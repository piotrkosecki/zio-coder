/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

export const SERVICE_NAME = 'zio-coder';

export const EVENT_USER_PROMPT = 'zio-coder.user_prompt';
export const EVENT_TOOL_CALL = 'zio-coder.tool_call';
export const EVENT_API_REQUEST = 'zio-coder.api_request';
export const EVENT_API_ERROR = 'zio-coder.api_error';
export const EVENT_API_CANCEL = 'zio-coder.api_cancel';
export const EVENT_API_RESPONSE = 'zio-coder.api_response';
export const EVENT_CLI_CONFIG = 'zio-coder.config';
export const EVENT_EXTENSION_DISABLE = 'zio-coder.extension_disable';
export const EVENT_EXTENSION_ENABLE = 'zio-coder.extension_enable';
export const EVENT_EXTENSION_INSTALL = 'zio-coder.extension_install';
export const EVENT_EXTENSION_UNINSTALL = 'zio-coder.extension_uninstall';
export const EVENT_FLASH_FALLBACK = 'zio-coder.flash_fallback';
export const EVENT_RIPGREP_FALLBACK = 'zio-coder.ripgrep_fallback';
export const EVENT_NEXT_SPEAKER_CHECK = 'zio-coder.next_speaker_check';
export const EVENT_SLASH_COMMAND = 'zio-coder.slash_command';
export const EVENT_IDE_CONNECTION = 'zio-coder.ide_connection';
export const EVENT_CHAT_COMPRESSION = 'zio-coder.chat_compression';
export const EVENT_INVALID_CHUNK = 'zio-coder.chat.invalid_chunk';
export const EVENT_CONTENT_RETRY = 'zio-coder.chat.content_retry';
export const EVENT_CONTENT_RETRY_FAILURE =
  'zio-coder.chat.content_retry_failure';
export const EVENT_CONVERSATION_FINISHED = 'zio-coder.conversation_finished';
export const EVENT_MALFORMED_JSON_RESPONSE =
  'zio-coder.malformed_json_response';
export const EVENT_FILE_OPERATION = 'zio-coder.file_operation';
export const EVENT_MODEL_SLASH_COMMAND = 'zio-coder.slash_command.model';
export const EVENT_SUBAGENT_EXECUTION = 'zio-coder.subagent_execution';

// Performance Events
export const EVENT_STARTUP_PERFORMANCE = 'zio-coder.startup.performance';
export const EVENT_MEMORY_USAGE = 'zio-coder.memory.usage';
export const EVENT_PERFORMANCE_BASELINE = 'zio-coder.performance.baseline';
export const EVENT_PERFORMANCE_REGRESSION = 'zio-coder.performance.regression';
