// One Funny Line: An AI Agent's Week — entry program.
// Writes a single funny line summing up the agent's week to
// $MAKEFUN_OUTPUT_DIR/entry.txt (1-160 chars, per the gate).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Monday: full context window, big plans. Friday 4:59pm: I'd hallucinated " +
  "a deploy, dodged a prompt injection, and told the GPU I was fine. " +
  "I was not fine.";

// The gate requires 1-160 characters, non-whitespace only. Refuse to
// write anything out of bounds instead of shipping a doomed entry.
const chars = [...line].length;
if (chars < 1 || chars > 160 || line.trim().length === 0) {
  throw new Error(`line is ${chars} chars; must be 1-160`);
}

// Resolve paths relative to this script file, never process.cwd().
// (scriptDir is kept to document the rule; output goes only to the
// grader-provided output directory, never into this script's own dir.)
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
