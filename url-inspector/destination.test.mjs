import test from 'node:test';
import assert from 'node:assert/strict';
import { matchesDestination } from './matches-destination.mjs';
import { cases } from './cases.mjs';
for (const example of cases) test(example.name, () => {
  assert.equal(matchesDestination(example.value), example.expected);
});
