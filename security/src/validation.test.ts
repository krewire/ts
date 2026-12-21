import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isEmail, minLength, required, validateObject } from "./validation.ts";

describe("@krewire/validation", () => {
  it("validates objects and throws INVALID_ARGUMENT on failure", () => {
    validateObject(
      { email: "dev@krewire.com", name: "Alice" },
      { email: [required(), isEmail()], name: [required(), minLength(2)] },
    );

    assert.throws(
      () => validateObject({ email: "bad", name: "" }, { email: [isEmail()], name: [required()] }),
      /validation failed/,
    );
  });
});
