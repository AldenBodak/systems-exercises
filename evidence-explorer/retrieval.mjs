import { questions, passages, scenarios } from './handbook.mjs';
import { buildAnswer } from './build-answer.mjs';

/** @param {string} text */
export function words(text) {
  return new Set(text.toLowerCase().match(/[a-z0-9]+/g) ?? []);
}

/**
 * One point per distinct search word found in the passage text.
 * Titles are not scored. Ties use passage ID, never a claim label.
 * @param {string[]} terms
 * @param {typeof passages} source
 */
export function rankPassages(terms, source) {
  const uniqueTerms = [...new Set(terms.map(term => term.toLowerCase()))];
  return source.map(passage => {
    const tokens = words(passage.text);
    const matched = uniqueTerms.filter(term => tokens.has(term));
    return { passage, matched, score: matched.length };
  }).filter(hit => hit.score > 0)
    .sort((a, b) => b.score - a.score || (a.passage.id < b.passage.id ? -1 : a.passage.id > b.passage.id ? 1 : 0));
}

/** @param {{ questionId?: string, scenario?: string, limit?: number }} options */
export function runSearch({ questionId = 'booking', scenario = 'complete', limit = 3 } = {}) {
  const question = questions.find(item => item.id === questionId);
  const sourceSet = scenarios.find(item => item.id === scenario);
  if (!question || !sourceSet || !Number.isInteger(limit) || limit < 1 || limit > 8) {
    throw new RangeError('Choose a known question, source set, and a passage limit from 1 to 8.');
  }
  const source = passages.filter(passage => {
    if (scenario === 'conflict') return true;
    if (passage.id === 'P07' || passage.id === 'P08') return false;
    return scenario !== 'missing' || !passage.claims.some(claim => claim.questionId === question.id);
  });
  const ranked = rankPassages(question.terms, source);
  const selected = ranked.slice(0, limit);
  return {
    question, sourceSet, source, ranked, selected, limit,
    answer: buildAnswer(question.id, selected.map(hit => hit.passage)),
  };
}
