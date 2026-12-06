/**
 * Repair this policy. Inputs are finite, validated simulated values.
 * Return { action: 'stop', reason } or { action: 'attempt', timeoutMs }.
 * See README.md for the rules and their precedence. Do not change the tests.
 */
export function decideNext(state) {
  // BUG: Every attempt gets a fresh deadline, and no stop conditions are checked.
  return { action: 'attempt', timeoutMs: state.deadlineMs };
}
