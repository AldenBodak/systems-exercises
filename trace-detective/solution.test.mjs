import test from 'node:test';
import assert from 'node:assert/strict';
import { measureCoverage } from './solution.mjs';
import { cases } from './cases.mjs';
for (const example of cases) test(example.name, () => {
  assert.deepEqual(measureCoverage(example.spans, example.start, example.end), example.expected);
});
