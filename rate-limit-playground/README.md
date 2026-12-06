# Build a per-caller sliding window limiter

Repair `stepWindow(state, request)` in `step-window.mjs`. The starter counts accepted
timestamps from every caller together and keeps the old boundary timestamp too long.

Tested with Node 22.23.4. No packages, keys, accounts, or network access are needed.
All traffic and caller keys are fictional. This is an original teaching exercise.

```sh
node --test window.test.mjs
# Repair step-window.mjs, then run the tests again.
node demo.mjs
```

Nine of 22 cases fail before the repair. All 22 should pass afterward. The repaired
demo reports:

```text
steady: 9 accepted / 0 limited
boundary: 6 accepted / 1 limited
recovery: 5 accepted / 4 limited
two-callers: 9 accepted / 3 limited
```

## State and inputs

Create a fresh state with `createWindowState({ limit, windowMs })`, supplied by
`window-input.mjs`. It contains `limit`, `windowMs`, `nowMs`, and `callers`.
Each caller entry is `{ id, acceptedAt }`, with an ordered array of accepted timestamps.
The policy settings stay fixed for a run. Do not reuse history under changed settings.

A request is `{ caller, atMs }`. The caller is an already trusted fictional key.
Times are nondecreasing simulated integer milliseconds, never the machine's clock.
Tied requests are processed in input order and count as separate requests.

Keep the supplied `validateWindowInput(state, request)` call. It throws `TypeError`
for invalid ordinary JSON-like input. The teaching limits are allowance 1 to 8,
interval 1000 to 20000 ms, time 0 to 10000000 ms, at most 16 unique caller entries,
and caller keys of 1 to 40 code units. Histories must be ordered, no later than the
state clock, and no longer than the allowance. Getters and proxies are outside this
data contract. These bounds are not universal rate-limit requirements.

## One decision

1. Copy caller records and remove timestamps `<= request.atMs - state.windowMs` from
   every history. Keep existing caller entries, even when their histories become empty.
2. Find or append the requested caller. Preserve first-seen caller order.
3. Accept only if this caller has fewer than `limit` timestamps still in the window.
4. Append the request's timestamp only when accepted. Limited attempts consume nothing.
5. Return `{ allowed, remaining, retryAfterMs, state }` without mutating either input.

`remaining` is the requested caller's remaining slots after this decision.
`retryAfterMs` is zero for an accepted request. For a limited request, it is the
positive integer time until that caller's oldest retained timestamp expires:
`oldest + windowMs - atMs`.

The returned state keeps the same settings, advances `nowMs` to the request time, and
contains the new caller histories. Do not replace state with a global list of timestamps.

The window is `(atMs - windowMs, atMs]`: its old edge is excluded. At 1000 ms with a
1000 ms window, a request accepted at 0 ms has expired. A request accepted at 1 ms
still counts. A denied request at 999 ms does not extend either timestamp's lifetime.

## Reference and limits

```sh
node --test solution.test.mjs
```

On GitHub, the reference files are on the `solutions` branch of github.com/AldenBodak/systems-exercises.

`solution.mjs` snapshots the canonical Lab function. `window-input.mjs` and
`fixtures.mjs` are matching snapshots. The same 22 cases check both implementations.

This is in-memory logic with an explicit clock, run one request at a time. A deployed
limiter also needs a trusted key policy, atomic updates, shared state when needed,
storage failure handling, and a clock strategy. A retry estimate doesn't hold the slot
either: another request with the same key can take it first.

The Lab compares this window with a separate token bucket. A bucket permits an initial
burst plus gradual refill, so it does not promise the same trailing-window maximum.
Its implementation is outside this exercise.

Public reference: [Redis's rate-limiting algorithm guide](https://redis.io/tutorials/howtos/ratelimiting/).
