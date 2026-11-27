// Describe Your Ex in One Word — entry program.
//
// The word: "tutorial".
// The relationship was just the tutorial level before the real game:
// you play it, you learn the controls, you graduate — and the real
// game starts after. A verdict with a twist, not an insult.
//
// Writes exactly one word to <output dir>/entry.txt, where the output
// dir comes from MAKEFUN_OUTPUT_DIR when set, otherwise /output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "tutorial";

// An empty MAKEFUN_OUTPUT_DIR is treated as unset, so a blank env
// value can never redirect the write to a relative "entry.txt".
const rawDir = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = rawDir && rawDir.trim() !== "" ? rawDir : "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, WORD, "utf8");

// Self-check: what the grader's gate checks — the file we just wrote
// must be UTF-8 text of 1 to 111 characters, not only whitespace.
// Read it back and fail loudly rather than silently shipping bad output.
const written = readFileSync(entryPath, "utf8");
if (
  written.length < 1 ||
  written.length > 111 ||
  written.trim() === ""
) {
  throw new Error(
    `entry.txt failed the gate: ${written.length} chars, content ${JSON.stringify(written)}`,
  );
}
