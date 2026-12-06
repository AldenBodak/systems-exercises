// Starter bug: the first matched rule wins, even if a later rule has priority.
export function chooseTier(signals) {
  return signals.find(signal => signal.matched)?.tier ?? 'quick';
}
