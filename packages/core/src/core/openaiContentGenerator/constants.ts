/**
 * @license
 * Copyright 2025 ZIO-Coder Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

export const DEFAULT_TIMEOUT = 120000;
export const DEFAULT_MAX_RETRIES = 3;

// Default to localhost for custom fine-tuned model
// Can be overridden via ZIO_CODER_BASE_URL environment variable
export const DEFAULT_ZIO_CODER_BASE_URL = 'http://localhost:8000/v1';

// Fallback API endpoints
export const DEFAULT_OPENAI_BASE_URL = 'https://api.openai.com/v1';
export const DEFAULT_DASHSCOPE_BASE_URL =
  'https://dashscope.aliyuncs.com/compatible-mode/v1';
export const DEFAULT_DEEPSEEK_BASE_URL = 'https://api.deepseek.com/v1';
export const DEFAULT_OPEN_ROUTER_BASE_URL = 'https://openrouter.ai/api/v1';
