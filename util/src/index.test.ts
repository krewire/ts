import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { addMoney, paginate, slugify } from "./index.ts";

describe("@krewire/util", () => {
  it("slugifies, paginates, and adds matching currencies", () => {
    assert.equal(slugify("Hello Krewire! "), "hello-krewire");
    const page = paginate([1, 2, 3, 4, 5], 2, 2);
    assert.deepEqual(page.items, [3, 4]);
    assert.equal(page.totalPages, 3);
    assert.deepEqual(addMoney({ amountMinor: 100, currency: "USD" }, { amountMinor: 250, currency: "USD" }), { amountMinor: 350, currency: "USD" });
    assert.throws(() => addMoney({ amountMinor: 1, currency: "USD" }, { amountMinor: 1, currency: "IDR" }));
  });
});
