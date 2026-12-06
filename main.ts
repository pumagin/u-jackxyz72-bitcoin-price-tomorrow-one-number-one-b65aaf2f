// Bitcoin Price Tomorrow: One Number, One Reason
// Target: Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07
// (the day after the 2026-12-06 16:05 UTC entry deadline).
//
// Call basis (fetched live at build time, 2026-12-05 ~17:15 UTC):
//   CoinGecko: BTC $43,089, -14.9% in 24h, 24h volume $117.7B.
//   Two-day slide from ~$52,900 to ~$43,100: a sharp selloff, not a drift.
// The program runs in a no-network sandbox, so the call below is fixed
// at build time from that live price; it fetches nothing at grade time.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = import.meta.dirname;

const ENTRY =
  "Bitcoin closes at $42,480 on 7 December 2026 (00:00 UTC). " +
  "After a -14.9% day on $118B volume, sellers keep control into the weekend, " +
  "$43,000 gives way, and the fall slows near $42,500 as the two-day flush loses momentum.";

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

const dir = outputDir();
// Never delete the output directory: the grader mounts it as a volume.
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(dir, "entry.txt")}`);
console.log(ENTRY);
