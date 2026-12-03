// One-Star Earth: An Alien's Verdict — make.fun program/v1 entry (Node 22).
// Tournament winner, extra-mile counted ending: breakfast interrupted
// eleven times by strangers the alien will never meet.
// Writes the review to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every resident carries a glowing rectangle that interrupts meals to announce strangers are angry elsewhere. One star: excellent scenery; breakfast was interrupted eleven times by people I will never meet.";

const MAX_CHARS = 250;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  if (text.length > MAX_CHARS) throw new Error(`gate: ${text.length} chars, max ${MAX_CHARS}`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  if (sentences > 2) throw new Error(`brief: ${sentences} sentences, at most two allowed`);
  if (!text.includes("One star:")) throw new Error("brief: one-star verdict close missing");
  if (text.includes("!")) throw new Error("brief: deadpan verdict, no exclamation marks");
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== LINE) throw new Error("verify: entry.txt mismatch");
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    throw new Error("verify: entry.txt byte length mismatch");
  }
  checkGate(written);
}

main();
