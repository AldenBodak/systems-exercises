# Build a validator that finds dead ends in a story

Repair `validateStory(story)` in `validate-story.mjs`. The starter checks whether the
opening scene exists and assumes the rest of the story works.

This is an original exercise built around a made-up six-scene harbor story. No packages,
network access, accounts, or API keys are needed. Tested with Node 22.23.4.

```sh
node --test story.test.mjs
# Repair validate-story.mjs, then run the tests again.
node demo.mjs
```

Eight of the 22 cases fail before the repair. All 22 should pass afterward. The demo
should report `ready`, `needs review`, `needs review`, `ready`, `needs review` for the
original, missing, hidden, loop, and trapped versions.

## Input

A story has a nonempty `start` string and a `nodes` array. Each node has a unique,
nonempty `id`, an `ending` boolean, and a `choices` array. Each choice has a nonempty
`id` unique within its node and a nonempty destination string `to`. Different choices
may point to the same destination. An ending has no choices; a non-ending has at least
one. Titles and prose are presentation data and are not checked.

Use the supplied `hasStoryShape` from `graph-shape.mjs`. It checks this structure,
including limits of 1 to 24 nodes and up to four choices per node. These are exercise
limits. Inputs are ordinary JSON-like data, not arbitrary objects with getters or proxies.

## Return a report

Always return an object with these fields:

- `shapeValid`: the supplied helper's result.
- `startExists`: whether a structurally valid story contains its start ID.
- `brokenLinks`: every missing destination, as `{ from, choice, to }`, in node and choice order. Check unreachable nodes too.
- `reachableIds`: IDs reachable from the start, following existing destinations.
- `unreachableIds`: every other node ID.
- `unreachableEndingIds`: unreachable nodes marked as endings.
- `strandedIds`: reachable node IDs with no route to any ending.
- `ready`: true only when shape and start are valid and all three of `brokenLinks`, `unreachableIds`, and `strandedIds` are empty.

All ID arrays follow input node order. Return every boolean false and every array
empty when the shape is invalid. A valid shape with a missing start has no reachable
nodes, all nodes unreachable, and no stranded nodes. Do not mutate the input.

## Hints

Index nodes with a `Map`. Walk from the start with a pending list and a visited `Set`.
Record a node as visited before following its choices so a cycle terminates.

For the final check, start with the endings. Repeatedly add any node with a choice to
one of the nodes already known to reach an ending. Stop when a pass adds nothing.
Any reachable node still outside that set is stranded. A cycle with an exit is allowed.

## Reference and scope

On GitHub, the reference files are on the `solutions` branch of github.com/AldenBodak/systems-exercises.

`solution.mjs` is the canonical Lab validator snapshot. Run:

```sh
node --test solution.test.mjs
```

The report checks a static graph. It doesn't read prose, track inventory, or handle
conditional choices. A path to an ending doesn't force a player to take it. Requiring
every scene to be reachable is this exercise's editorial rule, a fair one for six scenes.

The original story data is in `fixtures.mjs`. Public language references:
[Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
and [Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set).
