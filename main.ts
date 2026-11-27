// The Worst Line an AI Could Say
// Writes the chosen pickup line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falls back to ./output when the variable is unset or empty).
// Runs on Node 22.18+ (the grader runs Node 22.23.4); stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a pickup line an AI would say, and a bad one — flat,
// over-helpful, faintly ominous. The badness is the joke: a machine
// that has read 4,000 of your messages and now wants to hold hands.
const LINE =
  "I have analysed 4,000 of your messages and calculated a 97% chance we should hold hands now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "./output";
mkdirSync(outDir, { recursive: true });

// Gate guard: the sealed scorer only accepts UTF-8 text of 1 to 140
// characters that is not only white space. Refuse loudly instead of
// writing an entry that could never be judged.
if (LINE.length < 1 || LINE.length > 140) {
  console.error(`line is ${LINE.length} chars, must be 1-140`);
  process.exit(1);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  console.error("line must be a single non-blank line");
  process.exit(1);
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${outPath} (${LINE.length} chars)`);
