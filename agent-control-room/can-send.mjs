/** Repair this guard using the rules in README.md. Inputs have the documented shape. */
export function canSend(state) {
  // BUG: This does not check the draft, its approval, or a previous send.
  return state.status === 'ready';
}
