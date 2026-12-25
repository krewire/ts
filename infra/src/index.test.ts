import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { diffState } from "./index.ts";

describe("@krewire/infra", () => {
  it("computes create, noop, and delete actions", () => {
    const plan = diffState(["a", "b"], ["b", "c"]);
    assert.deepEqual(plan, [
      { id: "a", action: "create" },
      { id: "b", action: "noop" },
      { id: "c", action: "delete" },
    ]);
  });
});
