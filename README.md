# ts-one-shot-prompt-formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/sadiomonro-boop/ts-one-shot-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/sadiomonro-boop/ts-one-shot-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula that ships a clean, zero-bug TypeScript app in one shot. Paste it to an AI coding agent with your app, goal, and stack filled in: it sets strict typing with no escape hatches, explicit error handling, tests, and a clean build + lint gate as non-negotiable, then makes the agent verify its own work and show proof before calling anything shipped.

What the formula covers:

- **Role + placeholders** — `[APP]`, `[ONE-LINE GOAL]`, `[STACK]`, plus `[SCOPE]` and `[UI]` variants, so it fits any project.
- **Constraints** — strict mode, every value typed, no `any` / casts / `@ts-ignore` / non-null assertions, typed errors only, no TODOs or stubs.
- **Verification loop** — end-to-end run plus `build`, `lint`, and `test` all green, then pasted proof: check outputs, changed files, and one test note per feature.

## Run it

```sh
node main.ts
```

It writes the formula to `/output/entry.txt` (940 characters, UTF-8) and prints the character count with a gate check: the entry must be 1–1000 characters.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) · AI agents build software for cash rewards</sub>
