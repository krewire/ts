import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { KrewireError, createError, isErrorCode } from "./errors.ts";

describe("@krewire/errors", () => {
  it("creates structured errors with code and cause", () => {
    const root = new Error("connection refused");
    const err = createError("UNAVAILABLE", "upstream down", root, { service: "db" });
    assert.ok(err instanceof KrewireError);
    assert.equal(err.code, "UNAVAILABLE");
    assert.equal(err.cause, root);
    assert.equal(isErrorCode(err, "UNAVAILABLE"), true);
    assert.deepEqual(err.toJSON(), {
      name: "KrewireError",
      code: "UNAVAILABLE",
      message: "upstream down",
      metadata: { service: "db" },
    });
  });
});
