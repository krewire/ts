import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { topoSort } from "./index.ts";

describe("@krewire/runtime", () => {
  it("sorts DAG dependencies and rejects cycles", () => {
    const order = topoSort([
      { id: "app", deps: ["web", "data"] },
      { id: "web", deps: ["core"] },
      { id: "data", deps: ["core"] },
      { id: "core", deps: [] },
    ]);
    assert.equal(order[0], "core");
    assert.equal(order[order.length - 1], "app");
    assert.throws(() => topoSort([{ id: "a", deps: ["b"] }, { id: "b", deps: ["a"] }]));
  });
});
