import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Logger } from "./index.ts";

describe("@krewire/log", () => {
  it("filters by level and includes child fields", () => {
    const lines: string[] = [];
    const log = new Logger({
      level: "info",
      service: "api",
      sink: (line) => lines.push(line),
    }).child({ trace_id: "t-1" });

    log.debug("ignored");
    log.info("ready", { port: 8080 });

    assert.equal(lines.length, 1);
    const parsed = JSON.parse(lines[0]!) as Record<string, unknown>;
    assert.equal(parsed.level, "info");
    assert.equal(parsed.service, "api");
    assert.equal(parsed.trace_id, "t-1");
    assert.equal(parsed.port, 8080);
  });
});
