// Explicit teaching limits keep all credit arithmetic exact in JavaScript numbers.
/** @typedef {{ limit: number, windowMs: number, nowMs: number, callers: { id: string, acceptedAt: number[] }[] }} WindowState */
export const maxTimeMs = 10_000_000;
export function validateConfig(config) {
  if (!config || !Number.isInteger(config.limit) || config.limit < 1 || config.limit > 8 ||
      !Number.isInteger(config.windowMs) || config.windowMs < 1000 || config.windowMs > 20_000) {
    throw new TypeError('Use an integer allowance from 1 to 8 and interval from 1000 to 20000 ms.');
  }
}
export function validateCommon(state, request) {
  validateConfig(state);
  if (!Number.isInteger(state.nowMs) || state.nowMs < 0 || state.nowMs > maxTimeMs ||
      !Array.isArray(state.callers) || state.callers.length > 16 || !request ||
      typeof request.caller !== 'string' || !request.caller || request.caller.length > 40 ||
      !Number.isInteger(request.atMs) || request.atMs < state.nowMs || request.atMs > maxTimeMs) {
    throw new TypeError('Use valid state, a caller key, and monotonic integer simulated time.');
  }
  const ids = new Set();
  for (const caller of state.callers) {
    if (!caller || typeof caller.id !== 'string' || !caller.id || caller.id.length > 40 || ids.has(caller.id)) {
      throw new TypeError('Caller entries need unique nonempty IDs.');
    }
    ids.add(caller.id);
  }
  if (!ids.has(request.caller) && ids.size === 16) throw new TypeError('The exercise supports up to 16 caller keys per run.');
}
export function validateWindowInput(state, request) {
  validateCommon(state, request);
  for (const caller of state.callers) {
    if (!Array.isArray(caller.acceptedAt) || caller.acceptedAt.length > state.limit ||
        caller.acceptedAt.some((time, index, times) => !Number.isInteger(time) || time < 0 ||
          time > state.nowMs || (index > 0 && time < times[index - 1]))) {
      throw new TypeError('Accepted timestamps must be ordered, bounded, and no later than the state clock.');
    }
  }
}
/** @returns {WindowState} */
export function createWindowState(config = { limit: 4, windowMs: 10_000 }) {
  validateConfig(config);
  return { limit: config.limit, windowMs: config.windowMs, nowMs: 0, callers: [] };
}
