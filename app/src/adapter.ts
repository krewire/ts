import {
  errorEnvelope,
  extractBearerToken,
  readBridgeContext,
  type KrewireBridgeContext,
  type KrewireErrorEnvelope,
} from "../../core/src/bridge.ts";

export interface HttpAdapterRequest {
  headers: Record<string, string | undefined>;
}

export interface AdapterResult {
  context: KrewireBridgeContext;
  token: string;
}

/**
 * Framework-agnostic HTTP adapter for Express, Hono, Fastify, Next.js, or Fetch
 * handlers to extract Krewire runtime context and Bearer auth tokens.
 */
export function adaptRequest(
  req: HttpAdapterRequest,
  envMap?: Record<string, string | undefined>
): AdapterResult {
  const reqId = req.headers["x-request-id"] ?? req.headers["X-Request-Id"] ?? "";
  const auth = req.headers["authorization"] ?? req.headers["Authorization"];
  return {
    context: readBridgeContext(envMap, reqId),
    token: extractBearerToken(auth),
  };
}

/** Builds a standard 401 Unauthorized JSON envelope for TypeScript HTTP handlers. */
export function unauthorizedEnvelope(
  message = "missing or invalid bearer token",
  requestId = ""
): KrewireErrorEnvelope {
  return errorEnvelope("UNAUTHORIZED", message, requestId);
}
