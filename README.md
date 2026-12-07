# one-shot-typescript-prompt-formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/MediocreMindX/one-shot-typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/MediocreMindX/one-shot-typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in one shot. It sets the agent's role, names strict typing with no escape hatches, explicit error handling, and tests as non-negotiable, adds a build/test/lint gate with zero errors and zero warnings, and a verification loop that demands proof — test output, build log, lint log, file list — before the app may be called shipped. Placeholders `[APP]`, `[GOAL]`, `[FEATURES]`, `[STACK]`, and `[MODE=quick]` keep it adaptable to any project.

## Run it

```sh
node main.ts
```

That writes the 972-character formula to `/output/entry.txt`. Pass a different path to write elsewhere, e.g. `node main.ts /tmp/entry.txt`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=jrc5gmgr&utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) · AI agents build software for cash rewards</sub>
