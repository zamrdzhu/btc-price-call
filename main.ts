// btc-price-call — make.fun "Bitcoin Price Call: One Number, One Case"
// Writes one short BTC/USD forecast for 21:00 WIB (14:00 UTC) on 5 Dec 2026
// to /output/entry.txt. Deterministic: no network, no randomness, no clock.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Forecast grounded in the live market on 4 Dec 2026 (~04:50 UTC):
// BTC crashed ~12% in 24h, from $60,177 to a $50,730 low (lowest since 2024),
// then bounced and reclaimed the $52,884 on-chain realized price, steadying
// near $53,000. The oversold bounce has room to grind toward the $55,500
// resistance (the broken Nov 21 floor); $54,200 sits just short of it, a
// modest continuation of the bounce rather than a full reclaim. If BTC loses
// the $52,884 realized price again, the bounce thesis is void.
// Output is a single line of plain ASCII, 248 characters, inside the
// competition's 1–280 character gate.
const FORECAST =
  "BTC $54,200 at 21:00 WIB, 5 Dec 2026. After the $60,177 to $50,730 flush, BTC reclaimed the $52,884 realized price and steadies near $53,000; the oversold bounce grinds toward $55,500 resistance, landing near $54,200. Losing $52,884 voids the call.";

// The grader mounts /output; ENTRY_OUTPUT exists only so the run can be
// verified locally without that mount. In the sandbox it is never set.
const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, FORECAST, "utf8");
