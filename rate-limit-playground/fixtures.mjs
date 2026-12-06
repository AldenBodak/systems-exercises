import { validateConfig } from './window-input.mjs';

export const defaultSelection = { pattern: 'recovery', limit: 4, windowMs: 10_000 };
export const patterns = [
  { id: 'steady', label: 'Steady requests', detail: 'One request per refill interval. Watch both policies keep pace.' },
  { id: 'burst', label: 'One sudden burst', detail: 'A crowd arrives at once, then a request returns halfway through the interval.' },
  { id: 'boundary', label: 'At the window boundary', detail: 'Compare one millisecond before expiry with the exact expiry time.' },
  { id: 'recovery', label: 'Recovery after a burst', detail: 'Spend the initial allowance, then return as the bucket refills one token at a time.' },
  { id: 'two-callers', label: 'Two independent callers', detail: 'Caller A and caller B each get their own allowance. The labels are trusted fictional keys.' },
];
export function makeTraffic(pattern, config) {
  validateConfig(config);
  if (!patterns.some(item => item.id === pattern)) throw new TypeError('Choose an authored traffic pattern.');
  const events = [];
  const add = (atMs, caller = 'caller-a') => events.push({ caller, atMs });
  const { limit, windowMs } = config;
  const refillMs = Math.ceil(windowMs / limit);
  if (pattern === 'steady') for (let i = 0; i < 9; i++) add(i * refillMs);
  if (pattern === 'burst') {
    for (let i = 0; i < limit + 2; i++) add(0);
    add(Math.floor(windowMs / 2)); add(windowMs);
  }
  if (pattern === 'boundary') {
    for (let i = 0; i < limit; i++) add(0);
    add(windowMs - 1); add(windowMs); add(windowMs);
  }
  if (pattern === 'recovery') {
    for (let i = 0; i < limit + 1; i++) add(0);
    for (let i = 1; i <= limit; i++) add(i * refillMs);
  }
  if (pattern === 'two-callers') {
    for (let i = 0; i < limit + 1; i++) { add(0, 'caller-a'); add(0, 'caller-b'); }
    add(Math.floor(windowMs / 2), 'caller-b'); add(windowMs, 'caller-a');
  }
  return events;
}
