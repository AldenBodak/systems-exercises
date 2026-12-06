import test from 'node:test';
import assert from 'node:assert/strict';
import { verifyMessage } from './verify-message.mjs';
import { cases } from './cases.mjs';
for (const example of cases) {
  test(example.name, async () => {
    const input = structuredClone(example);
    assert.equal(await verifyMessage(input.body, input.tagHex, input.keyBytes), example.expected);
    assert.deepEqual(input, example, 'Keep the message, tag, and key unchanged.');
  });
}
