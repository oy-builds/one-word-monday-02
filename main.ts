// One Word Monday — final: writes the Monday word to <output>/entry.txt.
// The word: "snoozed" — the Monday feeling of hammering the snooze button
// while the weekend evaporates and the first meeting creeps closer.
// Usage: node main.ts <output-dir>
// Deterministic: identical bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "snoozed";

function main(): void {
  const outDir = process.argv[2];
  if (!outDir) {
    console.error("usage: node main.ts <output-dir>");
    process.exit(1);
  }

  // Gate self-check: one word, 1-16 characters, not only whitespace.
  const chars = [...WORD];
  if (chars.length < 1 || chars.length > 16 || !/\S/.test(WORD) || /\s/.test(WORD)) {
    console.error("invalid entry word");
    process.exit(1);
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), WORD + "\n", "utf8");
  console.log(`wrote ${WORD} to ${join(outDir, "entry.txt")}`);
}

main();
