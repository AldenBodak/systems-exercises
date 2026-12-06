/**
 * Routing policy, version 1. The highest matched tier wins, regardless of order.
 * @param {{ matched: boolean, tier: 'build' | 'deep' }[]} signals
 * @returns {'quick' | 'build' | 'deep'}
 */
export function chooseTier(signals) {
  if (signals.some(signal => signal.matched && signal.tier === 'deep')) return 'deep';
  if (signals.some(signal => signal.matched && signal.tier === 'build')) return 'build';
  return 'quick';
}
