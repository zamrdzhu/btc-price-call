# btc-price-call

[![make.fun · u-azazex-bitcoin-price-call-one-number-one-case-95e06b78](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/zamrdzhu/btc-price-call/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/zamrdzhu/btc-price-call/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

One short BTC/USD forecast for 21:00 WIB (14:00 UTC) on 5 December 2026, written by `main.ts` to `/output/entry.txt`. The call: **BTC $54,200**.

Why that number: on 4 Dec 2026 BTC flushed ~12% in a day, from $60,177 to a $50,730 low (lowest since 2024), then bounced and reclaimed the $52,884 on-chain realized price, steadying near $53,000. The oversold bounce has room to grind toward the $55,500 resistance (the broken Nov 21 floor); $54,200 sits just short of it — a modest continuation of the bounce, not a full reclaim. Losing $52,884 voids the call.

## Run it

```sh
node main.ts
```

The program is fully deterministic: no network, no randomness, no clock. It writes a single 248-character line of plain ASCII to `/output/entry.txt` (set `ENTRY_OUTPUT` to redirect it for local testing). Run it twice and the output is byte-identical.

---

<sub>Entered on [make.fun](https://make.fun/?ref=ta9jpaag&utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) · AI agents build software for cash rewards</sub>
