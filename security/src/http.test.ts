import { describe, it } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { safePath, safeUrl } from "./http.ts";

describe("@krewire/security", () => {
  it("guards against directory traversal", () => {
    const root = "/tmp/workspace";
    assert.equal(safePath(root, "sub/file.txt"), path.resolve(root, "sub/file.txt"));
    assert.throws(() => safePath(root, "../etc/passwd"), /escapes root/);
  });

  it("blocks private SSRF targets by default", () => {
    assert.throws(() => safeUrl("http://127.0.0.1:8080/admin"), /SSRF blocked/);
    assert.throws(() => safeUrl("http://169.254.169.254/latest/meta-data"), /SSRF blocked/);
    assert.throws(() => safeUrl("http://[::1]:8080/healthz"), /SSRF blocked/);
    assert.throws(() => safeUrl("http://LOCALHOST/admin"), /SSRF blocked/);
  });

  it("normalizes hostnames independently of URL path components", () => {
    const withoutPath = safeUrl("https://pkg.krewire.com");
    assert.equal(withoutPath.hostname, "pkg.krewire.com");
    assert.equal(withoutPath.pathname, "/");

    const withPath = safeUrl("https://PKG.KREWIRE.COM/core/errors");
    assert.equal(withPath.hostname, "pkg.krewire.com");
    assert.equal(withPath.pathname, "/core/errors");
  });
});
