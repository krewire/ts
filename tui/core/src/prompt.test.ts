import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { PromptIO } from "./prompt.ts";

describe("@krewire/tui PromptIO", () => {
  it("renders intro, note, table, progress, and interactive prompts", async () => {
    const lines: string[] = [];
    const answers = ["", "Bob", "y", "2", "1,2"];
    const io = new PromptIO({
      write: (l) => lines.push(l),
      readLine: async () => answers.shift() ?? null,
    });

    io.intro("Setup");
    io.note("Hello\nWorld", "Info");
    io.table(["Pkg", "Status"], [["@krewire/tui", "ok"]]);
    io.progress("Test", 1, 2, 10);

    const name = await io.text({ label: "Name", required: true });
    assert.equal(name, "Bob");

    const ok = await io.confirm("Continue?", false);
    assert.equal(ok, true);

    const choice = await io.select("Runtime", [
      { value: "go", label: "Go" },
      { value: "ts", label: "TypeScript" },
    ]);
    assert.equal(choice, "ts");

    const multi = await io.multiselect("Targets", [
      { value: "go", label: "Go" },
      { value: "ts", label: "TypeScript" },
    ]);
    assert.deepEqual(multi, ["go", "ts"]);
    assert.ok(lines.some((l) => l.includes("50%")));
  });
});
