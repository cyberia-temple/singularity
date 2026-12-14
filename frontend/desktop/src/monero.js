const { spawn } = require("node:child_process");

// Only an operator-configured, authenticated loopback wallet. No renderer RPC passthrough.
function rpc(method, params = {}) {
  const login = process.env.CYBERIA_XMR_LOGIN;
  if (!login || !/^[\w.-]+:[\w.+/@=-]+$/.test(login))
    throw Error("CYBERIA_XMR_LOGIN required");
  return new Promise((resolve, reject) => {
    const child = spawn(
      "curl",
      [
        "-q",
        "--config",
        "-",
        "--digest",
        "--noproxy",
        "*",
        "--fail",
        "--silent",
        "--max-time",
        "120",
        "-H",
        "Content-Type: application/json",
        "http://127.0.0.1:18083/json_rpc",
      ],
      { windowsHide: true },
    );
    let data = "";
    child.stdout.on("data", (chunk) => (data += chunk));
    child.on("error", reject);
    child.stdin.on("error", reject);
    child.on("close", (code) => {
      try {
        if (code) throw Error("Local Monero RPC unavailable");
        const response = JSON.parse(data);
        if (!response.result)
          throw Error(response.error?.message || "Monero RPC failed");
        resolve(response.result);
      } catch (e) {
        reject(e);
      }
    });
    child.stdin.end(
      'user = "' +
        login +
        '"\ndata = ' +
        JSON.stringify(
          JSON.stringify({ jsonrpc: "2.0", id: "0", method, params }),
        ) +
        "\n",
    );
  });
}

function handler(confirm, call = rpc) {
  let busy = false;
  return async (payment) => {
    if (busy) throw Error("Monero busy");
    busy = true;
    try {
      const { address } = await call("get_address", { account_index: 0 });
      if (!payment) return address;
      const { to, amount, from } = payment;
      if (
        from !== address ||
        !/^[48][1-9A-HJ-NP-Za-km-z]{94}$/.test(to) ||
        !/^\d{1,4}(\.\d{1,12})?$/.test(amount)
      )
        throw Error("Check Monero address and amount");
      const [whole, fraction = ""] = amount.split(".");
      const atomic = Number(whole + fraction.padEnd(12, "0"));
      if (!Number.isSafeInteger(atomic) || atomic <= 0)
        throw Error("Invalid XMR amount");
      const tx = await call("transfer", {
        account_index: 0,
        destinations: [{ address: to, amount: atomic }],
        do_not_relay: true,
        get_tx_metadata: true,
      });
      if (!tx.tx_metadata || !Number.isSafeInteger(tx.fee))
        throw Error("Invalid Monero transaction");
      if (
        !(await confirm(
          amount +
            " XMR\nFrom " +
            address +
            "\nTo " +
            to +
            "\nFee " +
            tx.fee +
            " piconero",
        ))
      )
        return null;
      try {
        const sent = await call("relay_tx", { hex: tx.tx_metadata });
        return sent.tx_hash || tx.tx_hash;
      } catch {
        throw Error("Check wallet history before retrying: " + tx.tx_hash);
      }
    } finally {
      busy = false;
    }
  };
}
module.exports = { handler };
