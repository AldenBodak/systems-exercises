# Measure how much of a request your spans cover

An original exercise by Alden Bodak. Every trace and timing is synthetic. No real
service, model, private project, or course material is used.

Tested with Node 22.23.4. No packages, accounts, or network access are required.

```sh
node --test coverage.test.mjs
```

Repair `measureCoverage(spans, windowStartMs, windowEndMs)` in
`measure-coverage.mjs`. The starter adds raw durations, so overlap can be counted
twice and work outside the request can be counted at all. Fifteen of 28 cases fail.

## The contract

All times are nonnegative safe-integer millisecond offsets on one monotonic clock.
Do not coerce strings or accept fractional, infinite, or unsafe integer values.

- Return `null` if `spans` is not an array, either window bound is invalid, or
  `windowEndMs < windowStartMs`. An equal start and end is a valid empty window.
- Ignore non-object/null members, invalid span bounds, and spans with an end before
  their start. The members are ordinary data objects, not proxies or getters.
- Each span uses `startMs` and `endMs`. Treat it as `[startMs, endMs)`: start included,
  end excluded. Zero-duration spans cover no time and produce no range.
- Clip each valid span to the window. Discard empty intersections.
- Return ascending merged `[start, end]` arrays under `ranges`. Merge overlapping
  and adjacent intervals. Never join separated intervals across a real gap.
- Return `elapsedMs`, `coveredMs`, and `uncoveredMs`. Elapsed is the window length;
  covered is the sum of merged range lengths; uncovered is elapsed minus covered.
- Do not change the input array or its objects. Return new range arrays.

The function returns `{ elapsedMs, coveredMs, uncoveredMs, ranges }` for every valid
collection/window combination, including empty collections. Parent IDs, labels,
and outcomes are not part of this calculation. The caller chooses which work spans
to include. The root request is represented by the window, not an extra work span.

## Check your repair

All 28 cases should pass. Then run:

```sh
node demo.mjs
node --test solution.test.mjs
```

Expected demo output after repair:

```text
overlap: 1200 ms covered, 400 ms uncovered, 1600 ms elapsed
retries: 1500 ms covered, 700 ms uncovered, 2200 ms elapsed
nested: 1200 ms covered, 300 ms uncovered, 1500 ms elapsed
gaps: 600 ms covered, 1200 ms uncovered, 1800 ms elapsed
```

On GitHub, the reference files are on the `solutions` branch of github.com/AldenBodak/systems-exercises.

`solution.mjs` is a snapshot of the Lab's function. `fixtures.mjs` supplies its four
authored traces. Try the exercise before reading the reference.

## What these numbers mean

A parent span may overlap its children. Parallel spans may overlap each other.
The union counts a moment once, regardless of how many selected spans cover it.
Adding durations answers a different question and may exceed the request elapsed
time. Neither number measures CPU use.

Uncovered time means no selected span covers that part of the window. It might be idle
time, a missing span, or something else; the number alone can't say. Timing also can't
tell you the critical path, or whether shortening the longest span would shorten the
request. Real traces can have clocks that disagree and spans that are missing. This
exercise uses one synthetic clock to keep that out of the way.

[OpenTelemetry's trace overview](https://opentelemetry.io/docs/concepts/signals/traces/)
explains spans, parent IDs, and timing fields. This is a small teaching model, not
an OpenTelemetry integration.
