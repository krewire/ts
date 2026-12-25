import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { EventBus } from "./index.ts";

describe("@krewire/messaging", () => {
  it("publishes events and supports unsubscribe", () => {
    const bus = new EventBus();
    const seen: string[] = [];
    const off = bus.subscribe<string>("user.created", (id) => seen.push(id));
    bus.publish("user.created", "u1");
    off();
    bus.publish("user.created", "u2");
    assert.deepEqual(seen, ["u1"]);
  });
});
