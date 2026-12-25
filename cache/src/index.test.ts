import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { MemoryCache } from "./index.ts";

describe("@krewire/cache", () => {
  it("stores and expires entries deterministically", () => {
    let t = 1000;
    const cache = new MemoryCache<string>(() => t);
    cache.set("k", "v", 500);
    assert.equal(cache.get("k"), "v");
    t = 1500;
    assert.equal(cache.get("k"), undefined);
  });
});
