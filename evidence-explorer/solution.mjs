/**
 * Evidence check, version 1. Uses authored claim labels, not text understanding.
 * Input passages have unique IDs and come only from the selected search results.
 * @typedef {{ id: string, claims: { questionId: string, value: string }[] }} EvidencePassage
 * @param {string} questionId
 * @param {EvidencePassage[]} selected
 * @returns {{ status: 'supported' | 'conflict' | 'missing', claims: { text: string, citationIds: string[] }[] }}
 */
export function buildAnswer(questionId, selected) {
  const groups = new Map();
  for (const passage of selected) {
    for (const claim of passage.claims) {
      if (claim.questionId !== questionId) continue;
      if (!groups.has(claim.value)) groups.set(claim.value, new Set());
      groups.get(claim.value).add(passage.id);
    }
  }
  const claims = [...groups].map(([text, ids]) => ({ text, citationIds: [...ids] }));
  return {
    status: claims.length === 0 ? 'missing' : claims.length === 1 ? 'supported' : 'conflict',
    claims,
  };
}
