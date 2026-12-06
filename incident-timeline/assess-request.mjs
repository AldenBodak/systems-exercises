// Starter: it trusts the first final-looking outcome anywhere in the collection.
export function assessRequest(records, requestId) {
  if (!Array.isArray(records)) return { status: 'unknown', evidenceIds: [] };
  const record = records.find(row => row && (row.outcome === 'completed' || row.outcome === 'failed'));
  return record ? { status: record.outcome, evidenceIds: [record.id] }
    : { status: 'unknown', evidenceIds: [] };
}
