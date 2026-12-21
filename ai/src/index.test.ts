import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { parseSSEStream } from "./index.ts";

describe("@krewire/ai", () => {
  it("parses SSE event blocks from a ReadableStream", async () => {
    const encoder = new TextEncoder();
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(encoder.encode("event: delta\ndata: {\"text\":\"hi\"}\n\ndata: [DONE]\n\n"));
        controller.close();
      },
    });

    const events = [];
    for await (const ev of parseSSEStream(stream)) {
      events.push(ev);
    }
    assert.deepEqual(events, [
      { event: "delta", data: "{\"text\":\"hi\"}" },
      { data: "[DONE]" },
    ]);
  });
});
