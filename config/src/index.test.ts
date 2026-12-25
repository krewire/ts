import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadConfig } from "./index.ts";

describe("@krewire/config", () => {
  it("applies defaults < overrides < env precedence", () => {
    const cfg = loadConfig(
      { host: "127.0.0.1", port: 8080, debug: false },
      { port: 9000 },
      { KRW_PORT: "9090", KRW_DEBUG: "true" },
    );
    assert.deepEqual(cfg, { host: "127.0.0.1", port: 9090, debug: true });
  });
});
