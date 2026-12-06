import test from 'node:test';
import assert from 'node:assert/strict';
import { canAccess } from './solution.mjs';
import { cases } from './cases.mjs';
for (const example of cases) {
  test(example.name, () => {
    const input = structuredClone(example);
    assert.equal(canAccess(input.user, input.action, input.resource), example.expected);
    assert.deepEqual(input, example);
  });
}
