const ready = { status: 'ready', draft: { version: 1 }, approvedVersion: 1, receipts: [] };
export const cases = [
  { name: 'allows the approved draft in a ready run', input: ready, expected: true },
  { name: 'waits while a review is pending', input: { ...ready, status: 'awaiting-approval' }, expected: false },
  { name: 'does not send while paused', input: { ...ready, status: 'paused' }, expected: false },
  { name: 'does not send after cancellation', input: { ...ready, status: 'cancelled' }, expected: false },
  { name: 'does not send after rejection', input: { ...ready, status: 'rejected' }, expected: false },
  { name: 'does not send after completion', input: { ...ready, status: 'completed' }, expected: false },
  { name: 'requires a draft', input: { ...ready, draft: null }, expected: false },
  { name: 'requires an approval', input: { ...ready, approvedVersion: null }, expected: false },
  { name: 'requires approval for the current version', input: { ...ready, draft: { version: 2 } }, expected: false },
  { name: 'refuses another send when a receipt exists', input: { ...ready, receipts: [{ version: 1 }] }, expected: false },
  { name: 'allows a changed draft after a fresh approval', input: { ...ready, draft: { version: 2 }, approvedVersion: 2 }, expected: true },
];
