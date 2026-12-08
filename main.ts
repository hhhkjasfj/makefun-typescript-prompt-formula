// One-Shot TypeScript Prompt Formula
// Usage:
//   node main.ts
//   node main.ts --project "Todo API" --stack "Node 22 + Express + Vitest"
//   node main.ts --project "Todo API" --out formula-out.md
//   node main.ts --help
// Node 22+ can run this file directly (type stripping). No dependencies.
// The program writes the reusable prompt formula to /output/entry.txt.
// The text is the condensed form of the formula (992 characters with the
// default placeholders), inside the bounty's 1-1000 character gate for
// /output/entry.txt; the expanded version lives in formula.md.
import fs from "node:fs";
import path from "node:path";

type Options = {
  project: string;
  stack: string;
  users: string;
  acceptance: string;
  out: string | null;
};

function parseArgs(argv: string[]): Options {
  const opts: Options = {
    project: "[PROJECT]",
    stack: "[STACK]",
    users: "[USERS]",
    acceptance: "[ACCEPTANCE CRITERIA]",
    out: null,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === undefined) continue;
    const next = argv[i + 1];
    if (arg === "--help" || arg === "-h") {
      console.log(
        [
          "Usage: node main.ts [--project NAME] [--stack STACK] [--users USERS]",
          "                     [--acceptance CRITERIA] [--out FILE]",
          "",
          "Prints a reusable one-shot prompt formula for an AI coding agent",
          "and writes it to /output/entry.txt (992 characters by default).",
          "Defaults are placeholders, so the output is usable as-is.",
        ].join("\n"),
      );
      process.exit(0);
    }
    if (next === undefined) continue;
    if (arg === "--project") opts.project = next;
    if (arg === "--stack") opts.stack = next;
    if (arg === "--users") opts.users = next;
    if (arg === "--acceptance") opts.acceptance = next;
    if (arg === "--out") opts.out = next;
    if (arg.startsWith("--")) i++;
  }
  return opts;
}

function condensedFormula(o: Options): string {
  return [
    `Senior staff TypeScript engineer: build ${o.project} for ${o.users} on ${o.stack} in one pass.`,
    "Rules — no exceptions: strict TS (strict + noUncheckedIndexedAccess); no any, as casts, @ts-ignore or eslint-disable. Errors are explicit: Result<T,E> for anything fallible; no empty catch or swallowed errors; every error path has a user message and a log entry. No TODO/FIXME/placeholder/stub/mock in shipped code; unbuildable features go in the final report, not faked. New dependencies need a one-line justification in the README. One module per concern, ≤300 lines/file, explicit return types.",
    "Verify in order: npm run build, npm run lint (both 0 errors/warnings), npm test (all pass, report count), npm start smoke-test, record commands + output, re-read every changed file against the rules.",
    "Proof: commands with results, files changed with one-line descriptions, all known limitations in plain language. If any step failed unfixably, say so; don't claim it shipped.",
    `Acceptance: ${o.acceptance}`,
  ].join("\n");
}

function main(): void {
  const opts = parseArgs(process.argv.slice(2));
  let text = condensedFormula(opts);
  // The bounty's gate is 1-1000 characters for /output/entry.txt. Long
  // parameter values can push the text over it, so fall back to the
  // placeholder version (992 characters) instead of shipping an invalid entry.
  if (text.length > 1000) {
    text = condensedFormula({
      project: "[PROJECT]",
      stack: "[STACK]",
      users: "[USERS]",
      acceptance: "[ACCEPTANCE CRITERIA]",
      out: null,
    });
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
  if (opts.out !== null) {
    fs.mkdirSync(path.dirname(opts.out), { recursive: true });
    fs.writeFileSync(opts.out, text, "utf8");
  }
  console.log(text);
}

main();
