import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line programmer horoscope: a forecast that sounds like a real
// horoscope until the last few words, with the bug in code review.
const line =
  "Scorpio: the stars say your code review this week will be short — the reviewer spotted the bug in your commit message before opening a single file.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
