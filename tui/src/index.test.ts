import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { App } from "./index.ts";

describe("@krewire/tui", () => {
  it("dispatches registered commands and suggests typos", async () => {
    const out: string[] = [];
    const app = new App({
      name: "krew",
      summary: "Krewire CLI",
      write: (line) => out.push(line),
    }).register({
      name: "status",
      summary: "Show status",
      run: ({ flags, write }) => {
        write(`json=${String(flags.json ?? false)}`);
        return 0;
      },
    });

    const code = await app.run(["status", "--json"]);
    assert.equal(code, 0);
    assert.deepEqual(out, ["json=true"]);

    await assert.rejects(() => app.run(["stats"]), /did you mean "status"/);
  });
});
