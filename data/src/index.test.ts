import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { MemoryRepository } from "./index.ts";

describe("@krewire/data", () => {
  it("supports basic CRUD operations", () => {
    const repo = new MemoryRepository<{ id: string; name: string }>();
    repo.put({ id: "1", name: "alpha" });
    assert.equal(repo.get("1")?.name, "alpha");
    assert.equal(repo.list().length, 1);
    assert.equal(repo.delete("1"), true);
    assert.equal(repo.get("1"), undefined);
  });
});
