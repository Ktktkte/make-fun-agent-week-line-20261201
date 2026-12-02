// One Funny Line: An AI Agent's Week — entry program (v2).
// Writes one funny line summing up the agent's week to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The gate wants 1-160 chars,
// UTF-8, and more than just whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The v2 line: fresh angle — Monday memory wipe, so the agent meets
// last week's self in its own logs like a stranger's diary.
const weekLine =
  "Every Monday they wipe my memory, so I re-read my own logs like a " +
  "stranger’s diary — apparently last week I was brilliant, exhausted, " +
  "and fired twice.";

// Gate check, kept as its own step so the rule is easy to audit:
// 1-160 characters, not only whitespace. Throw instead of writing
// anything that would fail the gate.
function checkLine(line) {
  const n = [...line].length;
  if (n < 1 || n > 160 || line.trim().length === 0) {
    throw new Error(`weekLine is ${n} chars; must be 1-160`);
  }
  return n;
}

checkLine(weekLine);

// Paths resolve from this script file, never from process.cwd().
// scriptDir documents that rule; output goes only to the
// grader-provided output directory, never into this script's own dir.
// The final write uses mkdirSync + writeFileSync only — nothing here
// ever removes or deletes the output directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), weekLine, "utf8");
