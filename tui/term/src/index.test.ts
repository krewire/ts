import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { bold, sanitize, supportsColor, wrap } from "./index.ts";

describe("@krewire/tui-term", () => {
  it("sanitizes ANSI and control sequences", () => {
    assert.equal(sanitize("\x1b[31mhello\x1b[0m\x1b]0;title\x07"), "hello");
  });

  it("respects NO_COLOR and wraps text", () => {
    assert.equal(supportsColor({ NO_COLOR: "1" }), false);
    assert.equal(supportsColor({ TERM: "dumb" }), false);
    assert.equal(bold("hi", false), "hi");
    assert.deepEqual(wrap("alpha beta gamma delta", 10), ["alpha beta", "gamma", "delta"]);
  });
});
