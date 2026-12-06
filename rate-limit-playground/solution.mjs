import { validateWindowInput } from './window-input.mjs';

/** One serialized decision. Window interval: (atMs - windowMs, atMs].
 * @param {import('./window-input.mjs').WindowState} state
 * @param {{caller: string, atMs: number}} request
 */
export function stepWindow(state, request) {
  validateWindowInput(state, request);
  const cutoff = request.atMs - state.windowMs;
  const callers = state.callers.map(entry => ({ id: entry.id,
    acceptedAt: entry.acceptedAt.filter(time => time > cutoff) }));
  let caller = callers.find(entry => entry.id === request.caller);
  if (!caller) { caller = { id: request.caller, acceptedAt: [] }; callers.push(caller); }
  const allowed = caller.acceptedAt.length < state.limit;
  if (allowed) caller.acceptedAt.push(request.atMs);
  const remaining = Math.max(0, state.limit - caller.acceptedAt.length);
  const retryAfterMs = allowed ? 0 : caller.acceptedAt[0] + state.windowMs - request.atMs;
  return { allowed, remaining, retryAfterMs,
    state: { limit: state.limit, windowMs: state.windowMs, nowMs: request.atMs, callers } };
}
