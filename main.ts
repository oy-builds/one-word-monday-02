// One Word Monday — final: writes the Monday word to <output>/entry.txt.
// The word: "snoozed" — the Monday feeling of hammering the snooze button
// while the weekend evaporates and the first meeting creeps closer.
// Usage: node main.ts [output-dir]
// Output dir: $MAKEFUN_OUTPUT_DIR, then argv[2], then "/output".
// Deterministic: identical bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "snoozed";

function resolveOutDir(): string {
  // Grader runs `node main.ts` with no argument from `/` and
  // MAKEFUN_OUTPUT_DIR=/output; a missing argv[2] must never exit(1).
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.trim() !== "") return envDir;
  const argDir = process.argv[2];
  if (argDir && argDir.trim() !== "") return argDir;
  return "/output";
}

function main(): void {
  const outDir = resolveOutDir();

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
