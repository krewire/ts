import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { expandConfigSecrets } from "./config.ts";

describe("@krewire/config", () => {
  it("recursively expands ${env:NAME} references in config objects", () => {
    const cfg = expandConfigSecrets(
      { db: { url: "postgres://${env:DB_PASS}@localhost/app" }, tags: ["${env:ENV}"] },
      { DB_PASS: "s3cr3t", ENV: "prod" },
    );
    assert.equal(cfg.db.url, "postgres://s3cr3t@localhost/app");
    assert.deepEqual(cfg.tags, ["prod"]);
  });
});
