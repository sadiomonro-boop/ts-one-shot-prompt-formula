// One-Shot TypeScript Prompt Formula.
// Writes the reusable prompt formula to /output/entry.txt.
// Run: node main.ts  (Node 22 runs TypeScript directly)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORMULA =
  "You are a senior TypeScript engineer. Build [APP]: [ONE-LINE GOAL], using [STACK]. " +
  "Rules — non-negotiable: strict mode on; every value typed, no `any`, no `unknown` casts, " +
  "no `@ts-ignore`, no non-null assertions; every failure returns a typed Result or throws a " +
  "named error — never swallow errors, never leave a TODO, stub, or dead code. " +
  "Deliver complete, runnable code in one pass — no follow-up round is assumed. " +
  "Write tests for the happy path, every error branch, and one edge case per feature. " +
  "Before you say shipped, verify: run the app once end to end, then `npm run build`, `npm run lint`, `npm test` until all " +
  "three pass with zero errors and zero warnings; fix the code, never relax a check. " +
  "Then prove it: paste all four checks' outputs, list every file you changed, and write " +
  "one line per feature stating how you tested it. " +
  "If a rule blocks you, redesign — do not bend the rule. " +
  "Variants: [SCOPE=minimal|full] · [UI=none|cli|web].";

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
