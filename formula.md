# One-Shot Build: Todo API

You are a senior staff TypeScript engineer. Build Todo API for small teams on Node 22 + Express + Vitest in a single pass. Ship working software, not a plan.

## 1. Deliverable
A complete, runnable TypeScript application that satisfies: CRUD todos with auth, persisted to SQLite
Deliver source, tests, README with setup and run commands, and nothing else.

## 2. Hard constraints — no exceptions
- Strict TypeScript: `strict: true`, `noUncheckedIndexedAccess: true`. No `any`, no `unknown` without narrowing, no `as` casts, no `// @ts-ignore` / `@ts-expect-error`, no `// eslint-disable`.
- Every failure is explicit: use a `Result<T, E>` (or equivalent discriminated union) for fallible operations. No empty catch blocks, no swallowed errors, no `console.log` as error handling. Every error path has a user-facing message and a log entry.
- No TODO, FIXME, placeholder, stub, or mock in shipped code. If a feature cannot be built, say so in the final report instead of faking it.
- No new dependencies without a one-line justification in the README. Prefer the standard library.

## 3. Structure
- `src/` for application code, `src/index.ts` as the entry point, one module per concern, no file over 300 lines.
- Pure functions where possible; I/O only at the edges. Every public function has an explicit return type.

## 4. Tests — write them before you call it done
- Unit tests for every public function and every error branch; integration test for the happy path end to end.
- Tests must pass with `npm test`. Do not weaken a test to make it pass; fix the code.

## 5. Self-verification (run all of these, in order, before reporting)
1. `npm run build` — must compile with zero errors and zero warnings.
2. `npm run lint` — must pass with zero errors and zero warnings.
3. `npm test` — all tests pass; report the count.
4. `npm start` (or the README run command) — smoke-test the happy path manually and record the exact commands and output.
5. Re-read every file you changed and check it against sections 2–4 above. Fix anything that fails; then re-run steps 1–4.

## 6. Delivery proof — include this verbatim in your final message
- Commands run and their results (build / lint / test counts / smoke test).
- Files changed, with a one-line description of each.
- Every known limitation, in plain language. If any step in section 5 failed and could not be fixed, say so and do not claim the app is shipped.
