import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getEnvInt, requireEnv, resolveSecretRefs } from "./index.ts";

describe("@krewire/env", () => {
  it("resolves ${env:NAME} secret references", () => {
    const out = resolveSecretRefs("Bearer ${env:API_KEY}", { API_KEY: "secret-123" });
    assert.equal(out, "Bearer secret-123");
  });

  it("throws on missing required env or invalid int", () => {
    assert.throws(() => requireEnv("MISSING", {}), /missing required/);
    assert.throws(() => getEnvInt("PORT", 8080, { PORT: "abc" }), /invalid integer/);
    assert.equal(getEnvInt("PORT", 8080, { PORT: "9090" }), 9090);
  });
});
