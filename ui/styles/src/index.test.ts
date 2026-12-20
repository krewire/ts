import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { cx, kuiClass, toCssVars } from "./index.ts";

describe("@krewire/ui-styles", () => {
  it("joins scoped class names and emits CSS variables", () => {
    assert.equal(cx(kuiClass("btn"), false, "primary"), "kui-btn primary");
    const css = toCssVars();
    assert.ok(css.includes("--kui-colors-primary: #39D353;"));
    assert.ok(css.includes("--kui-colors-secondary: #00D1C1;"));
    assert.ok(css.includes("--kui-glows-primary:"));
  });
});
