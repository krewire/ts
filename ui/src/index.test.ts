import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { badge, button, card, el, render, statCard } from "./index.ts";

describe("@krewire/ui", () => {
  it("escapes text and renders scoped components", () => {
    const html = render(el("div", { class: "box" }, button("<Save>")));
    assert.equal(
      html,
      '<div class="box"><button class="kui-btn kui-btn-primary" type="button">&lt;Save&gt;</button></div>',
    );
  });

  it("renders futuristic card, statCard, and badge primitives", () => {
    const c = render(card("Runtime", statCard("Latency", "12ms", "-4%"), badge("LIVE", "success")));
    assert.ok(c.includes('class="kui-card card"'));
    assert.ok(c.includes('class="kui-stat stat-card"'));
    assert.ok(c.includes('class="kui-badge kui-badge-success"'));
  });
});
