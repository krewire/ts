import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { HttpClient } from "./index.ts";

describe("@krewire/http", () => {
  it("performs typed JSON GET and blocks SSRF", async () => {
    const client = new HttpClient({
      baseUrl: "https://pkg.krewire.com",
      fetchImpl: async () =>
        new Response(JSON.stringify({ status: "ok" }), {
          status: 200,
          headers: { "content-type": "application/json" },
        }),
    });

    const data = await client.getJson<{ status: string }>("/healthz");
    assert.equal(data.status, "ok");

    await assert.rejects(() => client.getJson("http://127.0.0.1:8080/healthz"), /SSRF blocked/);
  });
});
