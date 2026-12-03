// Late Again: Funniest One-Line Excuse — @arnesa
// Writes a single one-line excuse for being late to work to /output/entry.txt.
// The line must be UTF-8 text of 1 to 159 characters, one line, no explanation.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late \u2014 my smart lock updated at 7:04 a.m., decided I was an intruder, and made me verify my identity to my own front door.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const chars = [...EXCUSE].length;
if (chars < 1 || chars > 159) {
  throw new Error(`excuse is ${chars} characters, must be 1-159`);
}
if (EXCUSE.includes("\n")) {
  throw new Error("excuse must be a single line");
}
if (EXCUSE !== EXCUSE.trim()) {
  throw new Error("excuse must not start or end with whitespace");
}
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
