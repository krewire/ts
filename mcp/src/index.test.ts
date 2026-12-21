import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { McpClient } from "./index.ts";

describe("@krewire/mcp", () => {
  it("lists tools via JSON-RPC 2.0", async () => {
    const client = new McpClient({
      endpoint: "https://krewire.com/mcp",
      fetchImpl: async () =>
        new Response(
          JSON.stringify({
            jsonrpc: "2.0",
            id: 1,
            result: { tools: [{ name: "get_ecosystem", description: "Return ecosystem topology" }] },
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        ),
    });

    const tools = await client.listTools();
    assert.equal(tools.length, 1);
    assert.equal(tools[0]!.name, "get_ecosystem");
  });
});
