/**
 * Summarize eligible records, not the real-world outcome of an export.
 * @returns {{ status: 'unknown' | 'completed' | 'failed' | 'conflicting', evidenceIds: string[] }}
 */
export function assessRequest(records, requestId) {
  if (!Array.isArray(records) || typeof requestId !== 'string' || requestId.trim() === '') {
    return { status: 'unknown', evidenceIds: [] };
  }
  const evidence = records.filter(record => record !== null && typeof record === 'object'
    && typeof record.id === 'string' && record.id.trim() !== ''
    && record.requestId === requestId && record.source === 'exporter'
    && record.event === 'export.finished'
    && (record.outcome === 'completed' || record.outcome === 'failed'));
  const outcomes = new Set(evidence.map(record => record.outcome));
  const status = outcomes.size > 1 ? 'conflicting'
    : outcomes.has('completed') ? 'completed'
    : outcomes.has('failed') ? 'failed' : 'unknown';
  // IDs are references, not chronology. Deduplicate and sort them for stable output.
  const evidenceIds = [...new Set(evidence.map(record => record.id))].sort();
  return { status, evidenceIds };
}
