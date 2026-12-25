import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { HealthRegistry, MetricCounter } from "./index.ts";

describe("@krewire/observability", () => {
  it("evaluates health probes and counts metrics", () => {
    const health = new HealthRegistry();
    health.register("db", () => true);
    health.register("cache", () => false);
    assert.equal(health.evaluate().status, "degraded");
    const counter = new MetricCounter();
    assert.equal(counter.inc("http_requests"), 1);
    assert.equal(counter.get("http_requests"), 1);
  });
});
