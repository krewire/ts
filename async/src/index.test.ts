import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { FeatureFlags, retry } from "./index.ts";

describe("@krewire/async", () => {
  it("retries transient failures and evaluates flags", async () => {
    let n = 0;
    const out = await retry(async () => {
      if (++n < 3) throw new Error("boom");
      return "ok";
    }, { attempts: 3, baseDelayMs: 0 });
    assert.equal(out, "ok");
    const flags = new FeatureFlags();
    flags.set("beta", true);
    assert.equal(flags.isEnabled("beta"), true);
    assert.equal(flags.isEnabled("missing", false), false);
  });
});
