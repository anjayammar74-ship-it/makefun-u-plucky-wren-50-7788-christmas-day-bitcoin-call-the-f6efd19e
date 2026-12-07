// Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast — make.fun entry (program/v1, no network, deterministic).
// Writes a short English BTC analysis ending with a Christmas Day 2026 price call
// to /output/entry.txt (falls back to ./output/entry.txt only if /output is not
// writable, e.g. local testing outside the sandbox).
// The gate allows 1–800 characters: refuse to hand in a text outside it
// instead of silently submitting an entry the grader would reject.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "Bitcoin trades near $47,170 on 7 Dec (CoinGlass, 11:52 UTC+8), up 6.8% in 24 hours but still down 21% in seven days after slumping to $40,953 over the weekend — its lowest since January 2024 (Reuters). The bounce is a capitulation washout, not a trend change: the 1-month return is -38% (Finnhub) and overhead supply sits at $52,000–$54,000, the 4 Dec open area. Into Christmas, thin holiday liquidity and year-end tax-loss selling cap rallies, while the washed-out low limits fresh downside. Call: $49,000 on Christmas Day 2026, range $44,000–$54,000, 55% confidence. Wrong if BTC closes below $43,400 or spot ETF outflows resume at pace.";

function outDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const dir = outDir();
if (TEXT.length < 1 || TEXT.length > 800) {
  console.error(`main.ts: entry text is ${TEXT.length} characters, outside the 1–800 gate`);
  process.exitCode = 1;
} else {
  writeFileSync(join(dir, "entry.txt"), TEXT, "utf8");
}
