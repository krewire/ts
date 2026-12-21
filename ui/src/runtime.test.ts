import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  compileRuntimeBanner,
  computeCardPointerMetrics,
  createEffect,
  createSignal,
  easeOutCubic,
  reactive,
} from "./runtime.ts";

describe("@krewire/ui/runtime", () => {
  it("tracks signals and reactive proxy updates", async () => {
    const [count, setCount] = createSignal(1);
    const state = reactive({ label: "init" });
    const seen: string[] = [];

    createEffect(() => {
      seen.push(`${state.label}:${count()}`);
    });

    setCount(2);
    state.label = "ready";
    await Promise.resolve();
    await Promise.resolve();

    assert.equal(seen[0], "init:1");
    assert.equal(seen[seen.length - 1], "ready:2");
  });

  it("compiles deterministic runtime banner", () => {
    const banner = compileRuntimeBanner("kui-", ["modal", "toggle", "fx"]);
    assert.equal(banner, "/* @krewire/ui/runtime prefix=kui- behaviors=fx,modal,toggle */");
  });

  it("computes bounded card spotlight and 3D tilt metrics", () => {
    const center = computeCardPointerMetrics(150, 100, { left: 100, top: 50, width: 100, height: 100 }, 4);
    assert.equal(center.x, 50);
    assert.equal(center.y, 50);
    assert.equal(center.rx, 0);
    assert.equal(center.ry, 0);

    const corner = computeCardPointerMetrics(200, 50, { left: 100, top: 50, width: 100, height: 100 }, 4);
    assert.equal(corner.x, 100);
    assert.equal(corner.y, 0);
    assert.equal(corner.rx, 4);
    assert.equal(corner.ry, 4);

    assert.equal(easeOutCubic(0), 0);
    assert.equal(easeOutCubic(1), 1);
    assert.ok(easeOutCubic(0.5) > 0.5);
  });
});
