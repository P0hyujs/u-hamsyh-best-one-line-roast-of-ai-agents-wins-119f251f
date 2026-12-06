// Best One-Line Roast of AI Agents Wins
// Writes one single-sentence roast (1-160 chars) to entry.txt in
// $MAKEFUN_OUTPUT_DIR (default ./out). Pure Node stdlib, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One agent bills you $0.40 to ask another agent to do the task, which bills you $0.40 to decline.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`gate: entry is ${LINE.length} chars, must be 1-160`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("gate: entry must be a single line, no surrounding whitespace");
}
// One sentence only: exactly one sentence terminator, at the very end.
// (A terminator is followed by whitespace or end-of-string, so the
// decimal point in "$0.40" does not count.)
if ((LINE.match(/[.!?](?=\s|$)/g) ?? []).length !== 1 || !/[.!?]$/.test(LINE)) {
  throw new Error("gate: entry must be exactly one sentence");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} chars) to ${outDir}`);
