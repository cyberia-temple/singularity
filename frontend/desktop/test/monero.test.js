const { test } = require("node:test");
const assert = require("node:assert/strict");
const { handler } = require("../src/monero");
const address = "4" + "a".repeat(94);
const payment = {
  from: address,
  to: "8" + "b".repeat(94),
  amount: "1.000000000001",
};
for (const accepted of [true, false]) {
  test("Monero relay requires native approval " + accepted, async () => {
    const calls = [];
    const invoke = handler(
      async (detail) => {
        assert.ok(detail.includes(payment.to));
        return accepted;
      },
      async (method, params) => {
        calls.push(method);
        if (method === "get_address") return { address };
        if (method === "transfer") {
          assert.equal(params.destinations[0].amount, 1000000000001);
          assert.equal(params.do_not_relay, true);
          return { fee: 50, tx_metadata: "signed" };
        }
        assert.equal(params.hex, "signed");
        return { tx_hash: "hash" };
      },
    );
    assert.equal(await invoke(), address);
    await assert.rejects(invoke({ ...payment, from: payment.to }));
    await assert.rejects(invoke({ ...payment, amount: "1e2" }));
    assert.equal(await invoke(payment), accepted ? "hash" : null);
    assert.equal(calls.includes("relay_tx"), accepted);
  });
}
