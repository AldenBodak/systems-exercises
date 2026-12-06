import { validateWindowInput } from './window-input.mjs';

// Broken starter: all callers share the count, and the cutoff stays one tick too long.
export function stepWindow(state, request) {
  validateWindowInput(state, request);
  const cutoff = request.atMs - state.windowMs;
  const callers = state.callers.map(entry => ({ id: entry.id,
    acceptedAt: entry.acceptedAt.filter(time => time >= cutoff) }));
  let caller = callers.find(entry => entry.id === request.caller);
  if (!caller) { caller = { id: request.caller, acceptedAt: [] }; callers.push(caller); }
  const allTimes = callers.flatMap(entry => entry.acceptedAt);
  const allowed = allTimes.length < state.limit;
  if (allowed) caller.acceptedAt.push(request.atMs);
  return { allowed, remaining: Math.max(0, state.limit - allTimes.length - Number(allowed)),
    retryAfterMs: allowed ? 0 : Math.min(...allTimes) + state.windowMs - request.atMs,
    state: { limit: state.limit, windowMs: state.windowMs, nowMs: request.atMs, callers } };
}
