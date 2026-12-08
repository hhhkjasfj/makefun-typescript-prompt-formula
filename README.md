# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/hhhkjasfj/makefun-typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/hhhkjasfj/makefun-typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Built for the [make.fun bounty](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

A small program that prints a reusable prompt formula: paste it into an AI
coding agent and it ships a clean, zero-bug TypeScript app in a single pass.

## What it does

`main.ts` writes a condensed version of the formula (under 1000 characters)
to `/output/entry.txt`. The formula sets the role (senior staff engineer),
the hard rules (strict typing, no `any`/`as`/`@ts-ignore`, explicit
`Result<T, E>` error handling, no TODO or placeholders, every dependency
justified), the structure (one concern per module, small pure functions),
the tests (failing test first), the self-verification chain
(`build` → `lint` → `test` → `smoke` → `read-through`), and a delivery
proof checklist — all adapted to your project through `--project`,
`--stack`, `--users` and `--acceptance`.

`formula.md` holds the full version of the same formula, about 2400
characters, with each section spelled out: role, hard rules, structure,
tests, self-verification, delivery proof, and how to adapt it.

## Run it

```sh
node main.ts
# entry.txt: the condensed formula for the default project (Todo API)

node main.ts --project "Todo API" --stack "Node 22 + Express + Vitest" \
  --users "a single user" --acceptance "all tests pass"
```

## Check it

```sh
node main.ts && wc -m /output/entry.txt   # 1-1000 chars
npm run build   # tsc --noEmit, strict
```

## Files

- `main.ts` — the program (plain JavaScript in a `.ts` file, Node 22,
  standard library only)
- `formula.md` — the full formula
- `package.json` — `"type": "module"`, Node 22
- `tsconfig.json` — `strict`, `noUncheckedIndexedAccess`
- `README.md` — this file
- `LICENSE` — MIT

## License

MIT — see `LICENSE`.
