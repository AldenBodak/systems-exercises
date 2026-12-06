# Systems exercises

Eleven small JavaScript exercises about the decisions behind real systems: retries and
deadlines, permission checks, webhook signatures, rate limits, traces, and more. Each
folder has a starter with a bug in it, tests that show the bug, and a demo you can run.

You need Node.js 22.23.4 or newer. There are no packages to install and no API keys.

## How to work through one

1. Fork or clone this repo.
2. Open a terminal in one exercise folder, for example `cd model-switchboard`.
3. Run `npm test`. Some tests fail on purpose. That's the starting point.
4. Read the folder's README, then fix the starter file until every test passes.
5. Run `node demo.mjs` to see your fix working.

## The exercises

| Folder | What you build | File to fix |
| --- | --- | --- |
| `access-control` | A permission check for a shared notes app | `can-access.mjs` |
| `agent-control-room` | An approval check for an agent | `can-send.mjs` |
| `branching-story-studio` | A validator that finds dead ends in a story | `validate-story.mjs` |
| `evidence-explorer` | A citation check for search results | `build-answer.mjs` |
| `incident-timeline` | An export-outcome check from messy logs | `assess-request.mjs` |
| `message-integrity` | An HMAC verifier for webhook messages | `verify-message.mjs` |
| `model-switchboard` | A retry policy that respects one deadline | `policy.mjs` |
| `prompt-router` | A prompt router you can argue with | `choose-tier.mjs` |
| `rate-limit-playground` | A per-caller sliding window limiter | `step-window.mjs` |
| `trace-detective` | A measure of how much of a request your spans cover | `measure-coverage.mjs` |
| `url-inspector` | A destination check that parses the URL | `matches-destination.mjs` |

## Reference solutions

When you want to compare, the reference solutions are on the
[`solutions` branch](../../tree/solutions). Each folder there adds `solution.mjs` and
`solution.test.mjs`. If you forked only `main`, look at that branch on this repo
instead.

## About this repo

The exercises are written and maintained by Alden Bodak. This repo is generated from
their source, so changes made here directly get replaced on the next update.

Licensed under the MIT License. See [LICENSE](LICENSE).
