// One-shot TypeScript prompt formula entry for make.fun.
// Prints a condensed, reusable prompt formula to /output/entry.txt
// (1-1000 chars). Paste it into an AI coding agent to get a clean,
// zero-bug TypeScript app in a single pass. Adapt it with
// --project / --stack / --users / --acceptance.
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = [
  "You are a senior staff engineer. Build {project} in TypeScript, in one pass, zero bugs.",
  "STACK: {stack}. USERS: {users}. ACCEPTANCE: {acceptance}.",
  "HARD RULES: strict + noUncheckedIndexedAccess; never any/as/@ts-ignore; errors are explicit Result<T,E>, never swallowed; no TODO, no placeholders, no stubs; every dependency justified in one line.",
  "STRUCTURE: one concern per module, small pure functions, I/O at the edges.",
  "TESTS: failing test first for each behaviour, then the code.",
  "VERIFY: build -> lint -> test -> smoke -> read-through; fix until all green.",
  "PROOF: paste build, lint, test and smoke output, and tick a checklist that every hard rule held.",
].join(" ");

// Parse --project / --stack / --users / --acceptance from the command line,
// falling back to defaults when a flag is missing or has no value.
function flag(name, fallback) {
  const i = process.argv.indexOf(name);
  if (i === -1 || i + 1 >= process.argv.length) return fallback;
  const value = process.argv[i + 1];
  return value && !value.startsWith("--") ? value : fallback;
}

const entry = FORMULA.replace("{project}", flag("--project", "Todo API"))
  .replace("{stack}", flag("--stack", "Node 22 + Express + Vitest"))
  .replace("{users}", flag("--users", "a single user"))
  .replace("{acceptance}", flag("--acceptance", "all tests pass"));

// The bounty only accepts 1-1000 characters; fail loudly instead of
// writing an over-long entry.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry length out of range: ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
