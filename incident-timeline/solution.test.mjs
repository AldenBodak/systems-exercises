import test from 'node:test';
import assert from 'node:assert/strict';
import { assessRequest } from './solution.mjs';
import { cases } from './cases.mjs';
for (const example of cases) test(example.name, () => {
  assert.deepEqual(assessRequest(example.records, example.requestId), example.expected);
});
