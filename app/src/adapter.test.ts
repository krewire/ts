import test from "node:test";
import assert from "node:assert/strict";
import { adaptRequest, unauthorizedEnvelope } from "./adapter.ts";

test("adaptRequest extracts Krewire context and Bearer token", () => {
  const res = adaptRequest(
    {
      headers: {
        Authorization: "Bearer tok_app_123",
        "X-Request-Id": "req-ts-app-1",
      },
    },
    { KRW_ENV: "production", KRW_DEBUG: "1" }
  );
  assert.equal(res.context.env, "production");
  assert.equal(res.context.debug, true);
  assert.equal(res.context.requestId, "req-ts-app-1");
  assert.equal(res.token, "tok_app_123");
});

test("unauthorizedEnvelope returns canonical Krewire error", () => {
  assert.deepEqual(unauthorizedEnvelope("denied", "req-9"), {
    error: { code: "UNAUTHORIZED", message: "denied", request_id: "req-9" },
  });
});
