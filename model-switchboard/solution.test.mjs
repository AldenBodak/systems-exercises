import test from 'node:test';
import assert from 'node:assert/strict';
import { cases } from './cases.mjs';
import { decideNext } from './solution.mjs';

for (const example of cases) {
  test(example.name, () => assert.deepEqual(decideNext({ ...example.input }), example.expected));
}
