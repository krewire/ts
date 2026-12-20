import { describe, it } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { safePath, safeUrl } from "./index.ts";

describe("@krewire/security", () => {
  it("guards against directory traversal", () => {
    const root = "/tmp/workspace";
    assert.equal(safePath(root, "sub/file.txt"), path.resolve(root, "sub/file.txt"));
    assert.throws(() => safePath(root, "../etc/passwd"), /escapes root/);
  });

  it("blocks private SSRF targets by default", () => {
    assert.throws(() => safeUrl("http://127.0.0.1:8080/admin"), /SSRF blocked/);
    assert.throws(() => safeUrl("http://169.254.169.254/latest/meta-data"), /SSRF blocked/);
    assert.equal(safeUrl("https://pkg.krewire.com/core/errors").hostname, "pkg.krewire.com/go");
  });
});
