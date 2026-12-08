// One-Shot TypeScript Prompt Formula.
// Writes the reusable prompt formula to /output/entry.txt.
// Run: node main.ts  (Node 22 runs TypeScript directly)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORMULA =
  "You are a senior TypeScript engineer. Ship a clean, zero-bug [APP]: [ONE-LINE GOAL + ACCEPTANCE CRITERIA], using [STACK]. " +
  "Rules — non-negotiable: tsconfig strict on; `tsc --noEmit` clean; every value typed, no `any`, no `as unknown as T` double-casts, " +
  "no `@ts-ignore`, no non-null assertions; every failure returns a typed Result or throws a " +
  "named error — never swallow errors, never leave a TODO, stub, or dead code. " +
  "Deliver runnable code in one pass — no follow-up round is assumed. " +
  "Test the happy path, every error branch, and one edge case per feature. " +
  "Before you say shipped: run the app end to end against those criteria, then `npm run build`, `npm run lint`, `npm test` " +
  "until all pass with zero errors and zero warnings; fix the code, never relax a check. " +
  "Then prove it: paste all four checks' outputs, list changed files, and write " +
  "one line per feature stating how you tested it. " +
  "Variants: [SCOPE=minimal|full, same rules] · [UI=none|cli|web].";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, FORMULA, "utf8");

const chars = [...FORMULA].length;
const bytes = Buffer.byteLength(FORMULA, "utf8");
console.log(`wrote ${OUT}: ${chars} chars, ${bytes} bytes`);
if (chars < 1 || chars > 1000) {
  console.error("GATE FAIL: entry must be 1-1000 characters");
  process.exit(1);
}
console.log("gate OK: 1-1000 chars, non-blank UTF-8 text");
