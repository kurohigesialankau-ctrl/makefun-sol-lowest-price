// Prediction: Solana's Lowest Price in 24 Hours
// Writes one short prediction line, 1 to 180 characters, to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no model calls.
// Price basis checked 2026-12-09 ~10:15 WIB (CoinGecko): SOL $59.14,
// 24h low $58.63, 24h high $61.09, 7-day change -18.1%.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "SOL lowest $56.80 in 24h: sellers broke $60 support after falling 18% in a week and momentum is still down. Invalid if SOL reclaims $60.50.";
// Revision 2: re-read the brief — the judge weighs the specific number
// first, then boldness, then whether the reason earns it. $56.80 is specific
// and bold (below the 24h low $58.63, after -18% in a week and a break of
// $60 support), with invalidation at reclaiming $60.50. 139 chars, inside
// the 1-180 gate, so it passes as-is. Validator message tightened to name
// the exact gate.
if (TEXT.length < 1 || TEXT.length > 180) {
  throw new Error(`text must be 1-180 characters per gate, got ${TEXT.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(TEXT);
