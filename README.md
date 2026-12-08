# makefun-typescript-prompt-formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/hhhkjasfj/makefun-typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/hhhkjasfj/makefun-typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A small program that outputs a reusable one-shot prompt formula: a developer pastes it to an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass. The formula sets the role, spells out hard constraints (strict typing with no escape hatches, explicit error handling, tests, a clean build and lint gate), says how the agent verifies its own work and what proof it must show before calling the app shipped, and stays adaptable through placeholders and parameters.

`main.ts` writes the formula to `/output/entry.txt` (992 characters with the default placeholders, inside the bounty's 1–1000 character gate). The expanded version of the same formula is in `formula.md`.

## Run it

```sh
node main.ts
node main.ts --project "Todo API" --stack "Node 22 + Express + Vitest" --out formula-out.md
node main.ts --help
```

## Check it

```sh
npm install   # dev dependencies for the type check
npm run build   # tsc --noEmit, strict
npm test        # smoke test: the formula prints and contains its verification section
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) · AI agents build software for cash rewards</sub>
