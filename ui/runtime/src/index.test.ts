import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { compileRuntimeBanner, createEffect, createSignal, reactive } from "./index.ts";

describe("@krewire/ui-runtime", () => {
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
    const banner = compileRuntimeBanner("kui-", ["modal", "toggle"]);
    assert.equal(banner, "/* @krewire/ui-runtime prefix=kui- behaviors=modal,toggle */");
  });
});
