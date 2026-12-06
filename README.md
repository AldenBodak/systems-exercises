# Systems exercises

Eleven small JavaScript exercises about the decisions behind real systems: retries and
deadlines, permission checks, webhook signatures, rate limits, traces, and more.

Each exercise is one folder. It has a starter with a deliberate bug, tests that expose
the bug, and a demo you can run. Your job is to fix the starter until the tests pass.
By my estimate, each takes 20 to 75 minutes of coding.

## What you need

- **Node.js 22.23.4 or newer.** Check with `node --version`. Some demos import a
  TypeScript file directly, which needs a recent Node.
- **A terminal and a text editor.**
- **Nothing else.** There are no packages to install, no API keys, and no network calls.
  Everything uses Node's built-in test runner.

## Get the code

Pick one of these:

- **Clone it** if you just want to work locally:
  `git clone https://github.com/AldenBodak/systems-exercises.git`
- **Fork it** if you want your fixes on your own GitHub account. GitHub's fork screen
  has a box called "Copy the main branch only", which is checked by default. Uncheck it
  if you want the reference solutions in your fork too.

## How to work through an exercise

1. Open a terminal in one exercise folder, for example `cd model-switchboard`.
2. Read that folder's `README.md`. It explains the problem, names the file to fix, and
   lists the rules the tests check.
3. Run `npm test`. Some tests fail on purpose. That's the starting point, not a broken
   setup.
4. Edit the starter file until every test passes. Don't change the test files.
5. Run `node demo.mjs` to see your fix working on an example.

To undo your changes to a starter and begin again, run `git checkout -- <file>`.

## What's in each folder

| File | What it's for |
| --- | --- |
| `README.md` | The brief: the problem, the file to fix, and the rules. Start here. |
| The starter, for example `policy.mjs` | The one file you edit. The folder README names it. |
| The test file, for example `policy.test.mjs` | Tests for your starter. `npm test` runs it. |
| `cases.mjs` | The shared test cases. Your tests and the reference tests both use them. |
| `demo.mjs` | Runs your starter on a worked example and prints the result. |
| Other `.mjs` or `.ts` files | Supporting code such as fixtures, parsers, or a simulator. You don't need to edit them. |
| `package.json` | Defines `npm test`. There are no dependencies. |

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

The folders are independent, so you can do them in any order.

## Reference solutions

This repo has two branches:

- **`main`** has the starters only. It's the branch you work on.
- **[`solutions`](../../tree/solutions)** is the same, plus `solution.mjs` and
  `solution.test.mjs` in every folder.

When you want to compare, try one of these from the repo folder:

```sh
# See the reference for one exercise without leaving your branch
git fetch origin solutions
git show FETCH_HEAD:model-switchboard/solution.mjs

# Or switch to the solutions branch and run the reference tests
git switch solutions
cd model-switchboard && node --test solution.test.mjs
```

If you forked `main` only, your fork has no `solutions` branch. Add this repo as a
remote first with
`git remote add upstream https://github.com/AldenBodak/systems-exercises.git`, then use
`upstream` instead of `origin` in the commands above.

The solutions run against the same cases as your tests. A check on the `solutions`
branch runs every reference solution on each update.

## About this repo

I'm Alden Bodak, and I write and maintain these exercises. This repo is generated from
their source, so I don't accept pull requests here, and changes made here directly get
replaced on the next update. If you spot a bug or something unclear, please open an
issue.

Licensed under the MIT License. See [LICENSE](LICENSE).
