/**
 * @license
 * Copyright 2025 ZIO-Coder Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

// Default models for ZIO-Coder
// These can be overridden via environment variables or config file
export const DEFAULT_ZIO_CODER_MODEL = 'qwen3-scala-zio';
export const DEFAULT_ZIO_CODER_FLASH_MODEL = 'qwen3-scala-zio';
export const DEFAULT_ZIO_CODER_EMBEDDING_MODEL = 'text-embedding-v4';

// Fallback to standard Qwen models if custom model not available
export const FALLBACK_MODEL = 'qwen3-coder-30b';
export const FALLBACK_FLASH_MODEL = 'qwen3-coder-7b';

// Model auto-selection
export const DEFAULT_MODEL_AUTO = 'auto';

// Thinking mode configuration
// Some thinking models do not default to dynamic thinking which is done by a value of -1
export const DEFAULT_THINKING_MODE = -1;

/**
 * Determines the effective model to use, applying fallback logic if necessary.
 *
 * When fallback mode is active, this function enforces the use of the standard
 * fallback model. This ensures graceful degradation when the primary model
 * is unavailable.
 *
 * @param isInFallbackMode Whether the application is in fallback mode.
 * @param requestedModel The model that was originally requested.
 * @returns The effective model name.
 */
export function getEffectiveModel(
  isInFallbackMode: boolean,
  requestedModel: string,
): string {
  // If we are not in fallback mode, simply use the requested model.
  if (!isInFallbackMode) {
    return requestedModel;
  }

  // If a smaller/faster model is requested (contains "7b" or "flash"), honor it
  if (requestedModel.includes('7b') || requestedModel.includes('flash')) {
    return requestedModel;
  }

  // Default fallback for ZIO-Coder
  return FALLBACK_MODEL;
}
