import test from 'node:test';
import assert from 'node:assert/strict';
import { canAccess } from './can-access.mjs';
import { cases } from './cases.mjs';
for (const example of cases) {
  test(example.name, () => {
    const input = structuredClone(example);
    assert.equal(canAccess(input.user, input.action, input.resource), example.expected);
    assert.deepEqual(input, example, 'Do not change the records to make a request pass.');
  });
}
