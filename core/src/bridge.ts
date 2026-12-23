/**
 * Cross-language Krewire polyglot bridge contract for TypeScript/Node/Browser.
 * Aligns runtime environment (KRW_*), Bearer token extraction, and standard
 * Krewire error envelopes across Go, TS, Python, PHP, and Rust services.
 */

export interface KrewireBridgeContext {
  env: string;
  debug: boolean;
  authUrl: string;
  requestId: string;
}

export interface KrewireErrorEnvelope {
  error: {
    code: string;
    message: string;
    request_id?: string;
  };
}

/** Reads Krewire runtime context from environment variables (KRW_*). */
export function readBridgeContext(
  envMap: Record<string, string | undefined> = typeof process !== "undefined" ? process.env : {},
  requestId = ""
): KrewireBridgeContext {
  const rawDebug = (envMap.KRW_DEBUG ?? "").trim().toLowerCase();
  return {
    env: (envMap.KRW_ENV ?? "").trim() || "local",
    debug: rawDebug === "1" || rawDebug === "true" || rawDebug === "yes",
    authUrl: (envMap.KRW_AUTH_URL ?? "").trim(),
    requestId: requestId || (envMap.KRW_REQUEST_ID ?? "").trim(),
  };
}

/** Extracts a Bearer token from an Authorization header value. */
export function extractBearerToken(authorizationHeader?: string | null): string {
  if (!authorizationHeader) return "";
  const trimmed = authorizationHeader.trim();
  if (trimmed.length < 7) return "";
  if (trimmed.slice(0, 7).toLowerCase() !== "bearer ") return "";
  return trimmed.slice(7).trim();
}

/** Builds a canonical Krewire cross-service error envelope. */
export function errorEnvelope(code: string, message: string, requestId = ""): KrewireErrorEnvelope {
  const err: KrewireErrorEnvelope["error"] = { code, message };
  if (requestId) err.request_id = requestId;
  return { error: err };
}
