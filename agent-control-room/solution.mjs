/**
 * Send guard, version 1. Used only by the in-memory teaching simulation.
 * @param {{ status: string, draft: { version: number } | null,
 * approvedVersion: number | null, receipts: { version: number }[] }} state
 */
export function canSend(state) {
  return state.status === 'ready'
    && state.draft !== null
    && state.approvedVersion === state.draft.version
    && state.receipts.length === 0;
}
