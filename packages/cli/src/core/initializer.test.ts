/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, expect, afterEach, vi } from 'vitest';
import type { LoadedSettings } from '../config/settings.js';
import { AuthType } from '@zio-coder/zio-coder-core';
import { deriveImplicitAuthType } from './initializer.js';

function makeSettings(
  auth: Partial<NonNullable<
    NonNullable<
      NonNullable<
        LoadedSettings['merged']['security']
      >['auth']
    >
  >> = {},
): LoadedSettings {
  return {
    merged: {
      security: {
        auth,
      },
    },
  } as LoadedSettings;
}

describe('deriveImplicitAuthType', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('returns enforced auth type when set', () => {
    const settings = makeSettings({ enforcedType: AuthType.ZIO_CODER_OAUTH });
    expect(deriveImplicitAuthType(settings)).toBe(AuthType.ZIO_CODER_OAUTH);
  });

  it('prefers OpenAI when OPENAI_API_KEY is available', () => {
    vi.stubEnv('OPENAI_API_KEY', 'sk-test');
    const settings = makeSettings();
    expect(deriveImplicitAuthType(settings)).toBe(AuthType.USE_OPENAI);
  });

  it('falls back to settings-stored apiKey when env var missing', () => {
    const settings = makeSettings({ apiKey: 'stored-key' });
    expect(deriveImplicitAuthType(settings)).toBe(AuthType.USE_OPENAI);
  });

  it('uses Qwen OAuth flag when provided', () => {
    vi.stubEnv('ZIO_CODER_OAUTH', '1');
    const settings = makeSettings();
    expect(deriveImplicitAuthType(settings)).toBe(AuthType.ZIO_CODER_OAUTH);
  });

  it('returns undefined when nothing is configured', () => {
    const settings = makeSettings();
    expect(deriveImplicitAuthType(settings)).toBeUndefined();
  });
});
