import test from 'node:test';
import assert from 'node:assert/strict';
import { cases } from './cases.mjs';
import { buildAnswer } from './build-answer.mjs';
for (const example of cases) {
  test(example.name, () => {
    const input = structuredClone(example.selected);
    assert.deepEqual(buildAnswer(example.questionId, input), example.expected);
    assert.deepEqual(input, example.selected, 'leave the selected passages unchanged');
  });
}
