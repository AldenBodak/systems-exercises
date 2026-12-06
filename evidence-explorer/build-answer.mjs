// Starter bug: this trusts the first claim and ignores the rest of the selection.
export function buildAnswer(questionId, selected) {
  const claim = selected[0]?.claims[0];
  if (!claim) return { status: 'missing', claims: [] };
  return {
    status: 'supported',
    claims: [{ text: claim.value, citationIds: [selected[0].id] }],
  };
}
