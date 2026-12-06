// Public teaching keys. Never use these as real credentials.
export function demoKey() { return Uint8Array.from({ length: 32 }, (_, index) => index + 1); }
export function differentKey() { return Uint8Array.from({ length: 32 }, (_, index) => 255 - index); }
export const originalBody = '{\n  "event": "repair.ready",\n  "ticket": "R-204",\n  "status": "ready"\n}';
export const changedBody = originalBody.replace('"status": "ready"', '"status": "collected"');
export const compactBody = JSON.stringify(JSON.parse(originalBody));
export const defaults = { body: originalBody, hashMode: 'original', tagMode: 'original', keyMode: 'matching' };
export const samples = [
  { id: 'unchanged', label: 'Original message', settings: { ...defaults } },
  { id: 'changed', label: 'Changed status', settings: { ...defaults, body: changedBody } },
  { id: 'replaced-hash', label: 'Changed message and hash', settings: { ...defaults, body: changedBody, hashMode: 'replace' } },
  { id: 'formatting', label: 'Only formatting changed', settings: { ...defaults, body: compactBody } },
];
