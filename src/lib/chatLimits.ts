// Per-visitor request limits: roomy for a real conversation, tight for a script.
export const CHAT_RATE_WINDOWS = [{ limit: 60, ms: 10 * 60_000 }, { limit: 200, ms: 24 * 60 * 60_000 }];
// Shared validation bounds.
export const CHAT_MAX_MESSAGE_CHARS = 10_000;
export const CHAT_HISTORY_TURNS = 12;
export const CHAT_HISTORY_CHARS = 16_000;
export const CHAT_MAX_REQUEST_BYTES = 512_000;
export const CHAT_MAX_OUTPUT_TOKENS = 4096;
export const CHAT_PROVIDER_TIMEOUT_MS = 120_000;
export const CHAT_CLIENT_TIMEOUT_MS = 135_000;
