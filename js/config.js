/*
 * Kai Thorne — site configuration
 * ------------------------------------------------------------------
 * WALLET SLOTS. Leave every value below as an empty string until the
 * real receiving address exists. The page never invents an address and
 * never prints a placeholder: with an empty slot it says that the
 * address comes with the invoice, which is true.
 *
 * To go live with a wallet:
 *   1. Paste the address exactly as your wallet shows it (no spaces).
 *   2. Save, redeploy, then send yourself a $1 test and check the tx
 *      hash on a block explorer before sharing the link.
 *
 * USDC on Solana   -> a base58 Solana address, 32–44 characters.
 * USDT on TRC-20   -> a Tron address starting with "T", 34 characters.
 *
 * Do not paste a seed phrase, a private key, or an exchange deposit
 * address that expects a memo. Receiving addresses only.
 */
window.KAITHORNE_CONFIG = {
  wallet: {
    solanaUsdc: "",
    tronUsdt: "TCqWPF5AvNSWDXPKCz3wjfE3878LpRiyM9"
  },

  // Optional: a NOWPayments invoice / payment-link base URL, e.g.
  // "https://nowpayments.io/payment/?iid=0000000000". Empty = not offered.
  nowpaymentsUrl: "",

  // Shown above the addresses once at least one is filled in. Keep the
  // amounts and the 50/50 split in step with the Packages section.
  depositNote: "50% to start, 50% on delivery. Send only on the network labelled below."
};
