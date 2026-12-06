/**
 * Model switchboard policy, version 1. Fictional credits and simulated time.
 * @param {{ elapsedMs: number, deadlineMs: number, spentCredits: number,
 * budgetCredits: number, nextCost: number, attempts: number,
 * maxAttempts: number, lastError: string | null }} state
 * @returns {{ action: 'attempt', timeoutMs: number } |
 * { action: 'stop', reason: 'permanent-error' | 'deadline' | 'attempt-limit' | 'budget' }}
 */
export function decideNext(state) {
  if (state.lastError === 'permanent') {
    return { action: 'stop', reason: 'permanent-error' };
  }
  const remainingMs = state.deadlineMs - state.elapsedMs;
  if (remainingMs <= 0) return { action: 'stop', reason: 'deadline' };
  if (state.attempts >= state.maxAttempts) {
    return { action: 'stop', reason: 'attempt-limit' };
  }
  if (state.nextCost > state.budgetCredits - state.spentCredits) {
    return { action: 'stop', reason: 'budget' };
  }
  return { action: 'attempt', timeoutMs: remainingMs };
}
