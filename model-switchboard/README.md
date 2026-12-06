# Build a retry policy that respects one deadline

Original exercise by Alden Bodak. Version 1. No dependencies, keys, network calls,
or real waiting. Tested with Node 22.23.4. The simulator is a snapshot of the
companion .tech exhibit; all providers, speeds, errors, and credits are fictional.

## Start

Unzip the download, open a terminal in this directory, and run:

```sh
node --version
node --test policy.test.mjs
```

Some tests intentionally fail. Repair `policy.mjs`, then run the same command.
You do not need `npm install`. Do not change the test cases to make them pass.

## Contract

`decideNext(state)` receives finite, validated values. Costs and elapsed time are
nonnegative, the deadline is positive, and attempt counts are whole numbers.
The caller selects an eligible candidate route before asking the policy to dispatch.

| Field | Meaning |
| --- | --- |
| `elapsedMs` | Total time already spent by this request |
| `deadlineMs` | Total allowance for headers and the complete simulated response |
| `spentCredits`, `budgetCredits` | Credits spent so far and the request's total cap |
| `nextCost` | Full fictional cost of dispatching the selected candidate |
| `attempts`, `maxAttempts` | Attempts already dispatched and the maximum allowed |
| `lastError` | `null`, `transient`, `permanent`, or `timeout` |

Apply these rules **in order**:

1. A `permanent` error stops with `{ action: 'stop', reason: 'permanent-error' }`.
2. No remaining time stops with reason `deadline`.
3. Reaching the attempt cap stops with reason `attempt-limit`.
4. An unaffordable next attempt stops with reason `budget`.
5. Otherwise return `{ action: 'attempt', timeoutMs: remainingMs }`.

Equality is deliberate: an attempt may spend the exact remaining credits, but it
must have a strictly positive amount of time available to start. A response that
completes exactly at the deadline succeeds in the simulator.

The policy returns a decision; it does not mutate the state, wait, dispatch, bill,
or select the provider. The simulator performs those steps.

## Inspect the example

```sh
node demo.mjs
```

For the supplied request, Swift fails after 450 ms. Deep finishes after another
1,200 ms. A correct policy gives Deep only **1,550 ms** of remaining allowance.
The result is success after **1,650 ms**, spending **8 fictional credits**.

A passing demo isn't enough on its own. Run all the tests too: they cover rejection,
overspending, attempt limits, and expired deadlines.

## Hints

- Subtract time already spent from the original deadline.
- Check the next cost against remaining credits, before dispatching.
- `>=` matters for attempt limits and exhausted time.
- An invalid request will not become valid by sending it again unchanged.

## Reference and further work

On GitHub, the reference files are on the `solutions` branch of github.com/AldenBodak/systems-exercises.

`solution.mjs` contains a reference implementation. Check it independently with:

```sh
node --test solution.test.mjs
```

Then try a new behavior: a retry delay must consume the same remaining time budget.
Write a failing test before changing the policy contract.

Real provider APIs, cancellation, idempotency, rate-limit headers, backoff, and
distributed coordination are all left out. A local timeout also doesn't mean the
remote work stopped. Those are good next questions if you want to keep going.
