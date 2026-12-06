import { defaults, simulate } from './simulator.ts';

// Uses your policy.mjs. This example performs no network requests or real waits.
const result = simulate(defaults);
console.table(result.attempts.map(({ name, startMs, durationMs, cost, outcome }) =>
  ({ provider: name, startMs, durationMs, cost, outcome })));
console.log(result.summary);
console.log(`${result.elapsedMs} ms, ${result.spentCredits} fictional credits`);
