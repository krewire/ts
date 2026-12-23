import test from "node:test";
import assert from "node:assert/strict";
import { errorEnvelope, extractBearerToken, readBridgeContext } from "./bridge.ts";

test("readBridgeContext resolves KRW_* env vars", () => {
  const ctx = readBridgeContext(
    { KRW_ENV: "production", KRW_DEBUG: "1", KRW_AUTH_URL: "https://auth.krewire.com" },
    "req-ts-1"
  );
  assert.equal(ctx.env, "production");
  assert.equal(ctx.debug, true);
  assert.equal(ctx.authUrl, "https://auth.krewire.com");
  assert.equal(ctx.requestId, "req-ts-1");
});

test("extractBearerToken extracts bearer token case-insensitively", () => {
  assert.equal(extractBearerToken("Bearer tok_ts"), "tok_ts");
  assert.equal(extractBearerToken("bearer   tok_2 "), "tok_2");
  assert.equal(extractBearerToken("Basic abc"), "");
  assert.equal(extractBearerToken(undefined), "");
});

test("errorEnvelope builds canonical Krewire error JSON", () => {
  assert.deepEqual(errorEnvelope("UNAUTHORIZED", "missing token", "req-ts-1"), {
    error: { code: "UNAUTHORIZED", message: "missing token", request_id: "req-ts-1" },
  });
});
