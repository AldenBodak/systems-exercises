# Build a citation check for search results

Original exercise by Alden Bodak. Version 1. Tested with Node 22.23.4.
No packages, keys, model calls, or network access are needed.

## Start

Open a terminal in the extracted `evidence-explorer` directory:

```sh
node --version
node --test answer.test.mjs
```

Six of the 11 cases fail on purpose. Repair `build-answer.mjs`. Keep the tests unchanged.
The starter trusts the first claim in the first passage, even if it answers a different
question. It also ignores support or disagreement in the rest of the selection.

## The contract

`buildAnswer(questionId, selected)` receives only the selected passages. Each has an ID
and an array of hand-written claim labels:

```js
const selected = [
  { id: 'A', claims: [{ questionId: 'booking', value: 'Book 48 hours ahead.' }] },
  { id: 'B', claims: [] },
];
```

1. Consider only claims whose `questionId` matches the question.
2. Group identical `value` strings. Preserve the order in which you first see them.
3. For each group, collect the supporting passage IDs in first-seen order, with no duplicates.
4. Return `missing` for no groups, `supported` for one, or `conflict` for more than one.
5. Do not mutate inputs, add outside sources, or invent an answer.

For that input and the `booking` question, return:

```js
{
  status: 'supported',
  claims: [{ text: 'Book 48 hours ahead.', citationIds: ['A'] }],
}
```

No support means exactly `{ status: 'missing', claims: [] }`. Conflicts keep each
different claim and its own citations. Do not pick a winner by score or majority vote.
The inputs are trusted teaching fixtures. Each ID identifies one passage. Labels use
the same exact string when they mean the same answer; this function does not compare
the meaning of different sentences.

## Follow the whole search

```sh
node demo.mjs
```

After your fix, the four outcomes should be:

```text
complete: supported
conflict: conflict
missing: missing
laptop: missing
```

`retrieval.mjs` ranks passages by distinct matching search words and selects a window.
It imports your `build-answer.mjs`. `handbook.mjs` contains the original fictional
passages, preset search words, and authored labels. Both are snapshots from the .tech
demo. You do not need to change them. Ranking does not read the claim labels.

## Hints and reference

A `Map` can group claims by their `value`. A `Set` can keep citation IDs unique.
Loop through every passage and every matching claim, then choose the status from the
number of distinct groups. Use local data structures instead of changing the input.

On GitHub, the reference files are on the `solutions` branch of github.com/AldenBodak/systems-exercises.

When ready, read `solution.mjs` or run its tests:

```sh
node --test solution.test.mjs
```

## Limits

Support is labeled by hand. There's no text understanding, embedding search, or trust
score here. The function only sees the selection it's given, so a contradicting passage
outside that window is missed, and a wrong label gives a wrong result.

Try `runSearch({ scenario: 'conflict', limit: 1 })` after your fix. It returns
`supported` because the other answer was excluded. Then use `limit: 8` and compare.
As a further exercise, write a test for sources that have been withdrawn, and filter
them before ranking. Decide how to explain that exclusion to a reader.
