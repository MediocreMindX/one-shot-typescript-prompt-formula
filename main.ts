/**
 * One-Shot TypeScript Prompt Formula.
 *
 * Writes a reusable prompt formula — the text a developer pastes to an
 * AI coding agent to ship a clean, zero-bug TypeScript app in one pass —
 * to /output/entry.txt.
 *
 * The formula is 972 characters: inside the gate (1-1000 UTF-8 chars,
 * not only whitespace). It is held as one constant so the program is
 * deterministic: the same bytes on every run.
 *
 * Usage: node main.ts [output_path]   (default: /output/entry.txt)
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORMULA: string =
  "You are a senior TypeScript engineer. Build [APP]: [GOAL]. Features: [FEATURES]. " +
  "Stack: [STACK]. Ship runnable code, README, and tests in one pass — not a plan. " +
  "Rules (non-negotiable): 1. Strict typing — tsconfig strict:true; every function typed in and out; " +
  "no `any`, no `unknown` casts, no @ts-ignore, no @ts-expect-error, no non-null assertion, " +
  "no implicit any; handle every case exhaustively. " +
  "2. Errors — return typed errors or a Result; never swallow failures, no empty catch, " +
  "every failure returns a clear message. " +
  "3. Tests — unit tests for happy, error, and empty cases; all must pass. " +
  "Keep functions small; name things by what they do. " +
  "Gate: `npm run build`, `tsc --noEmit`, and lint must pass with zero errors and zero warnings, " +
  "or do not ship. " +
  "Verify: build, test, lint, self-review, fix, re-run all; then show proof — test output, build log, " +
  "lint log, file list — before writing 'shipped'. " +
  "Variant: [MODE=quick] keeps the gate but drops tests to one smoke test.";

function main(argv: string[]): void {
  const outPath: string = argv[2] ?? "/output/entry.txt";
  if (FORMULA.length < 1 || FORMULA.length > 1000) {
    throw new Error(`formula must be 1-1000 characters, got ${FORMULA.length}`);
  }
  if (FORMULA.trim().length === 0) {
    throw new Error("formula must not be only whitespace");
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, FORMULA, "utf8");
  console.log(`wrote ${FORMULA.length} characters to ${outPath}`);
}

main(process.argv);
