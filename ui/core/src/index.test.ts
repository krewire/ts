import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { button, el, render } from "./index.ts";

describe("@krewire/ui", () => {
  it("escapes text and renders scoped components", () => {
    const html = render(el("div", { class: "box" }, button("<Save>")));
    assert.equal(
      html,
      '<div class="box"><button class="kui-btn kui-btn-primary" type="button">&lt;Save&gt;</button></div>',
    );
  });
});
