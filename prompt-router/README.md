# Build a prompt router you can argue with

Original exercise by Alden Bodak. Version 1. Tested with Node 22.23.4.
No packages, API keys, network calls, or generated replies are involved.

## Start

Open a terminal in the extracted `prompt-router` folder:

```sh
node --test tier.test.mjs
```

Three of the 12 cases fail on purpose. Fix `choose-tier.mjs` without changing the tests.
The starter returns the first matched tier, even when a later rule has higher priority.

## The contract

`chooseTier(signals)` receives an array of objects. Each has a `tier` of `build` or
`deep`, and a boolean `matched`. The array can be empty. For example:

```js
[
  { tier: 'build', matched: true },
  { tier: 'deep', matched: true },
]
```

Return a string:

1. `deep` if any matched signal has the Deep tier.
2. Otherwise `build` if any matched signal has the Build tier.
3. Otherwise `quick`.

Array order must not change the decision. Ignore unmatched signals and do not mutate
the array or its objects. Several Build matches cannot outvote a Deep match.

## Run the full example

```sh
node demo.mjs
```

The prompt contains both `TypeScript` and `distributed`. The starter chooses Build
because that rule appears first. After your fix, the demo should print:

```text
Tier: deep
Model: Atlas Deep
```

The fictional batch difference is zero because the chosen route is the same as the
always-Deep baseline. `routing.mjs` is a snapshot of the Lab's prompt checks, fictional
providers, and estimate calculation. It imports your policy. You do not need to edit it.

## Hints and reference

- Check for Deep before Build. Consider every matched rule.
- `Array.prototype.some` returns whether at least one item passes a check.
- Check both `matched` and `tier`; an unmatched Deep rule must not upgrade a route.

On GitHub, the reference files are on the `solutions` branch of github.com/AldenBodak/systems-exercises.

The reference is in `solution.mjs`:

```sh
node --test solution.test.mjs
```

## Limits

The prompt checks use length, fixed whole-word keywords, and code-like syntax. They do
not understand intent, negation, or quoted text. A simple question about the word
“compiler” can still select Deep. A long easy task can do the same.

Input tokens are estimated as one per four characters, rounded up. Reply length is
assumed, and costs and times are fictional. The comparison uses identical token counts
for both policies. It isn't a price quote, a quality evaluation, or a savings claim.

For a follow-up task, add an explicit manual override. Decide how to show both the
rule-based suggestion and the user's choice, then write tests for their precedence.
