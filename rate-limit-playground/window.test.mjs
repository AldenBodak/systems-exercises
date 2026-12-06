import test from 'node:test';
import assert from 'node:assert/strict';
import { stepWindow } from './step-window.mjs';
import { cases, runCase } from './cases.mjs';
for (const example of cases) test(example.name, () => {
  if (example.error) assert.throws(() => runCase(stepWindow, example), TypeError);
  else assert.deepEqual(runCase(stepWindow, example), example.expected);
});
