// Expected results are authored independently of the reference implementation.
const finished = (id, outcome = 'completed', requestId = 'req-41', changes = {}) =>
  ({ id, requestId, source: 'exporter', event: 'export.finished', outcome, ...changes });
const expected = (status, ...evidenceIds) => ({ status, evidenceIds });
export const cases = [
  { name: 'matching completion', requestId: 'req-41', records: [finished('A')], expected: expected('completed', 'A') },
  { name: 'matching failure', requestId: 'req-41', records: [finished('A', 'failed')], expected: expected('failed', 'A') },
  { name: 'empty collection remains unknown', requestId: 'req-41', records: [], expected: expected('unknown') },
  { name: 'another request cannot establish completion', requestId: 'req-41', records: [finished('A', 'completed', 'req-42')], expected: expected('unknown') },
  { name: 'a request prefix does not match', requestId: 'req-41', records: [finished('A', 'completed', 'req-410')], expected: expected('unknown') },
  { name: 'request IDs are case sensitive', requestId: 'REQ-41', records: [finished('A')], expected: expected('unknown') },
  { name: 'source must be the exporter', requestId: 'req-41', records: [finished('A', 'completed', 'req-41', { source: 'gateway' })], expected: expected('unknown') },
  { name: 'event must be a final export record', requestId: 'req-41', records: [finished('A', 'completed', 'req-41', { event: 'export.started' })], expected: expected('unknown') },
  { name: 'a gateway timeout is not an export failure', requestId: 'req-41', records: [finished('A', 'failed', 'req-41', { source: 'gateway', event: 'response.timeout' })], expected: expected('unknown') },
  { name: 'unrecognized outcomes do not settle a request', requestId: 'req-41', records: [finished('A', 'queued')], expected: expected('unknown') },
  { name: 'completion and failure remain conflicting', requestId: 'req-41', records: [finished('A'), finished('B', 'failed')], expected: expected('conflicting', 'A', 'B') },
  { name: 'reversing conflicting records cannot choose a winner', requestId: 'req-41', records: [finished('B', 'failed'), finished('A')], expected: expected('conflicting', 'A', 'B') },
  { name: 'all supporting IDs are returned in string sort order', requestId: 'req-41', records: [finished('B'), finished('A')], expected: expected('completed', 'A', 'B') },
  { name: 'repeated copies do not duplicate an evidence ID', requestId: 'req-41', records: [finished('A'), finished('A')], expected: expected('completed', 'A') },
  { name: 'unrelated failure does not conflict with this completion', requestId: 'req-41', records: [finished('X', 'failed', 'req-42'), finished('A')], expected: expected('completed', 'A') },
  { name: 'no record ID means no usable evidence reference', requestId: 'req-41', records: [finished('')], expected: expected('unknown') },
  { name: 'whitespace-only record IDs are unusable', requestId: 'req-41', records: [finished('  ')], expected: expected('unknown') },
  { name: 'a numeric record ID is outside the contract', requestId: 'req-41', records: [finished(7)], expected: expected('unknown') },
  { name: 'invalid members are ignored', requestId: 'req-41', records: [null, undefined, 3, 'completed', {}, finished('A')], expected: expected('completed', 'A') },
  { name: 'a non-array collection remains unknown', requestId: 'req-41', records: null, expected: expected('unknown') },
  { name: 'an empty requested ID is not a correlation key', requestId: '', records: [finished('A', 'completed', '')], expected: expected('unknown') },
  { name: 'a whitespace-only requested ID is invalid', requestId: '  ', records: [finished('A', 'completed', '  ')], expected: expected('unknown') },
  { name: 'a non-string requested ID is invalid', requestId: 41, records: [finished('A', 'completed', 41)], expected: expected('unknown') },
  { name: 'timestamps do not resolve incompatible outcomes', requestId: 'req-41', records: [finished('A', 'failed', 'req-41', { reported: '10:00:05' }), finished('B', 'completed', 'req-41', { reported: '10:00:03' })], expected: expected('conflicting', 'A', 'B') },
  { name: 'conflicting content with a repeated ID still remains conflicting', requestId: 'req-41', records: [finished('A'), finished('A', 'failed')], expected: expected('conflicting', 'A') },
];
