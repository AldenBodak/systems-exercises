# Build an approval check for an agent

Original exercise by Alden Bodak. Version 1. Tested with Node 22.23.4.
No package installation, model, network request, or real message is involved.

## Start

Open a terminal in the extracted `agent-control-room` directory:

```sh
node --version
node --test guard.test.mjs
```

Four cases intentionally fail. Repair `can-send.mjs`. Keep the tests unchanged.

## The rule

`canSend(state)` returns `true` only when all four conditions hold:

1. `state.status` is `ready`.
2. `state.draft` exists.
3. `state.approvedVersion` equals `state.draft.version`.
4. `state.receipts` is empty.

Otherwise return `false`. The function must not change the input or send anything.
Inputs have this shape, with a positive integer draft version:

```js
const state = {
  status: 'ready',
  draft: { version: 2 }, // or null
  approvedVersion: 2,   // or null
  receipts: [],        // a recorded send is { version: 2 }
};
```

Approval is for one version. If the draft changes, its old approval cannot authorize
the new text. A paused run cannot send, even if its draft was approved. Any existing
receipt means this one-send task has already used its send slot.

## Try the workflow

```sh
node demo.mjs
```

The demo plans a task, writes a draft, waits for approval, pauses, resumes, and records
one pretend send. It then repeats the send event. The final count stays at one.
The happy path won't catch a broken guard by itself. That's why the tests also cover
stale approvals, missing drafts, and existing receipts.

`workflow.ts` is a snapshot of the .tech demo and imports your `can-send.mjs`. It handles
valid state changes and ignores event IDs it has already accepted. You do not need to
change the workflow for this exercise.

## Hints

- Start with the status check, then check that the draft is not null.
- Compare version numbers, not just whether an approval exists.
- Return a boolean. An `&&` chain works because each condition is a comparison.
- Do not clear receipts to make a send look allowed.

## Reference

On GitHub, the reference files are on the `solutions` branch of github.com/AldenBodak/systems-exercises.

Read `solution.mjs` when ready. It uses the same cases:

```sh
node --test solution.test.mjs
```

After repairing the starter, all 11 cases should pass. As a further task, write a test
for an approval that expires after a fixed time, then extend the state and guard.

## Limits

All state stays in memory, and starting a new run clears it. Sending exactly once across
crashes, multiple servers, or network retries is a harder problem. It needs stored
state and a send service that recognizes repeats. This exercise doesn't try to solve it.
