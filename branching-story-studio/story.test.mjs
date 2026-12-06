import test from 'node:test';
import assert from 'node:assert/strict';
import { validateStory } from './validate-story.mjs';
import { cases } from './cases.mjs';
for (const example of cases) test(example.name, () => {
  assert.deepEqual(validateStory(example.story), example.expected);
});
