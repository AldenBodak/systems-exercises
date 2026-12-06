import test from 'node:test';
import assert from 'node:assert/strict';
import { chooseTier } from './choose-tier.mjs';
import { cases } from './cases.mjs';
for (const example of cases) {
  test(example.name, () => {
    const input = structuredClone(example.input);
    assert.equal(chooseTier(input), example.expected);
    assert.deepEqual(input, example.input, 'leave the signals unchanged');
  });
}
