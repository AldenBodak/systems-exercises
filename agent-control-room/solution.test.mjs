import test from 'node:test';
import assert from 'node:assert/strict';
import { cases } from './cases.mjs';
import { canSend } from './solution.mjs';
for (const example of cases) {
  test(example.name, () => assert.equal(canSend(structuredClone(example.input)), example.expected));
}
