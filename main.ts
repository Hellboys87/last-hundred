import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My last $100 goes to groceries for my mum — rice, chicken, eggs, and the good coffee she never buys herself — so we still have a reason to sit down and eat together.";

// Pre-write validation: the entry must be exactly one line of 1–280 characters.
if (LINE.length < 1 || LINE.length > 280) {
  console.error(`error: entry is ${LINE.length} characters, must be 1–280`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error("error: entry must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const dir = outDir.endsWith("entry.txt") ? outDir.slice(0, -"entry.txt".length) || "." : outDir;
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
