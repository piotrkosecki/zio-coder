/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  AuthType,
  IdeClient,
  IdeConnectionEvent,
  IdeConnectionType,
  logIdeConnection,
  type Config,
} from '@zio-coder/zio-coder-core';
import { type LoadedSettings } from '../config/settings.js';
import { performInitialAuth } from './auth.js';
import { validateTheme } from './theme.js';

export interface InitializationResult {
  authError: string | null;
  themeError: string | null;
  shouldOpenAuthDialog: boolean;
  geminiMdFileCount: number;
}

/**
 * Orchestrates the application's startup initialization.
 * This runs BEFORE the React UI is rendered.
 * @param config The application config.
 * @param settings The loaded application settings.
 * @returns The results of the initialization.
 */
export async function initializeApp(
  config: Config,
  settings: LoadedSettings,
): Promise<InitializationResult> {
  const ensuredAuthType =
    settings.merged.security?.auth?.selectedType ??
    maybeSelectImplicitAuth(settings);

  const authError = await performInitialAuth(config, ensuredAuthType);
  const themeError = validateTheme(settings);

  const shouldOpenAuthDialog =
    ensuredAuthType === undefined || !!authError;

  if (config.getIdeMode()) {
    const ideClient = await IdeClient.getInstance();
    await ideClient.connect();
    logIdeConnection(config, new IdeConnectionEvent(IdeConnectionType.START));
  }

  return {
    authError,
    themeError,
    shouldOpenAuthDialog,
    geminiMdFileCount: config.getGeminiMdFileCount(),
  };
}

function maybeSelectImplicitAuth(
  settings: LoadedSettings,
): AuthType | undefined {
  if (settings.merged.security?.auth?.selectedType) {
    return settings.merged.security.auth.selectedType;
  }

  if (settings.merged.security?.auth?.useExternal) {
    return undefined;
  }

  return deriveImplicitAuthType(settings);
}

export function deriveImplicitAuthType(
  settings: LoadedSettings,
): AuthType | undefined {
  const enforcedType = settings.merged.security?.auth?.enforcedType;
  if (enforcedType) {
    return enforcedType;
  }

  const apiKey =
    process.env['OPENAI_API_KEY'] || settings.merged.security?.auth?.apiKey;
  if (apiKey?.trim()) {
    return AuthType.USE_OPENAI;
  }

  if (process.env['ZIO_CODER_OAUTH']) {
    return AuthType.ZIO_CODER_OAUTH;
  }

  return undefined;
}
