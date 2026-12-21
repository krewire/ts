import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { cx, kuiClass, toCssVars } from "./styles.ts";

describe("@krewire/ui-styles", () => {
  it("joins scoped class names and emits CSS variables", () => {
    assert.equal(cx(kuiClass("btn"), false, "primary"), "kui-btn primary");
    const css = toCssVars();
    assert.ok(css.includes("--kui-colors-primary: var(--primary);"));
    assert.ok(css.includes("--kui-colors-secondary: var(--secondary);"));
    assert.ok(css.includes("--kui-glows-primary:"));
  });
});
