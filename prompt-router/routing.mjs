import { chooseTier } from './choose-tier.mjs';

export const tiers = { quick: 'Quick', build: 'Build', deep: 'Deep' };
export const maxCharacters = 4000;
export const samples = [
  { id: 'edit', label: 'A small edit', text: 'Fix a typo in my email draft about the meeting agenda.' },
  { id: 'code', label: 'A coding task', text: 'Write a TypeScript function that groups a list of books by author.' },
  { id: 'systems', label: 'A systems task', text: 'Design a distributed job queue with consensus, retries, and a clear recovery plan.' },
  { id: 'misleading', label: 'A misleading keyword', text: 'Explain the word compiler to a child.' },
];

// Entirely fictional providers, rates, and times. Credits are not currency.
/** @type {{ id: string, name: string, models: { tier: 'quick' | 'build' | 'deep', inputRate: number, outputRate: number, latencyMs: number }[] }[]} */
export const providers = [
  { id: 'atlas', name: 'Atlas', models: [
    { tier: 'quick', inputRate: 1, outputRate: 2, latencyMs: 180 },
    { tier: 'build', inputRate: 3, outputRate: 6, latencyMs: 650 },
    { tier: 'deep', inputRate: 8, outputRate: 16, latencyMs: 1500 },
  ] },
  { id: 'beacon', name: 'Beacon', models: [
    { tier: 'quick', inputRate: 2, outputRate: 3, latencyMs: 140 },
    { tier: 'build', inputRate: 5, outputRate: 8, latencyMs: 500 },
    { tier: 'deep', inputRate: 10, outputRate: 20, latencyMs: 1200 },
  ] },
  { id: 'cedar', name: 'Cedar', models: [
    { tier: 'quick', inputRate: 1, outputRate: 3, latencyMs: 200 },
    { tier: 'build', inputRate: 4, outputRate: 7, latencyMs: 700 },
    { tier: 'deep', inputRate: 9, outputRate: 18, latencyMs: 1700 },
  ] },
];

export const defaults = { prompt: samples[0].text, providerId: 'atlas', outputTokens: 400, volume: 1000 };
const technicalWords = ['typescript', 'refactor', 'optimize', 'debug', 'middleware', 'database schema', 'endpoint', 'caching', 'vector', 'embedding', 'langgraph', 'langchain', 'langsmith', 'trpc', 'prisma', 'rag'];
const systemsWords = ['consensus', 'multi-agent', 'state machine', 'raft', 'compiler', 'architect', 'architecture', 'telemetry', 'self-correcting', 'distributed'];

/** @param {string} text @param {string} phrase */
function containsPhrase(text, phrase) {
  const pattern = phrase.split(' ').map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\\s+');
  return new RegExp(`(?:^|[^\\p{L}\\p{N}_])${pattern}(?=$|[^\\p{L}\\p{N}_])`, 'iu').test(text);
}

/** The checks measure surface features only. They do not understand the request.
 * @param {string} prompt
 */
export function inspectPrompt(prompt) {
  if (typeof prompt !== 'string') throw new TypeError('Enter a text prompt.');
  const text = prompt.trim();
  const characters = [...text].length;
  if (!characters || characters > maxCharacters) throw new RangeError(`Enter between 1 and ${maxCharacters} characters.`);
  const technical = technicalWords.filter(word => containsPhrase(text, word));
  const systems = systemsWords.filter(word => containsPhrase(text, word));
  const code = text.includes('```') || (/\b(?:const|let|function)\b/i.test(text) && text.includes('{') && text.includes('}'));
  /** @type {{ id: string, label: string, tier: 'build' | 'deep', matched: boolean, detail: string }[]} */
  const signals = [
    { id: 'medium', label: 'More than 110 characters', tier: 'build', matched: characters > 110, detail: `${characters} characters after trimming the ends.` },
    { id: 'code', label: 'Code-like syntax', tier: 'build', matched: code, detail: 'A triple-backtick fence, or const, let, or function with both braces.' },
    { id: 'technical', label: 'Technical keywords', tier: 'build', matched: technical.length > 0, detail: technical.length ? `Matched: ${technical.join(', ')}.` : 'No listed technical keywords matched.' },
    { id: 'long', label: 'More than 250 characters', tier: 'deep', matched: characters > 250, detail: `${characters} characters after trimming the ends.` },
    { id: 'systems', label: 'Systems keywords', tier: 'deep', matched: systems.length > 0, detail: systems.length ? `Matched: ${systems.join(', ')}.` : 'No listed systems keywords matched.' },
  ];
  return { text, characters, signals };
}

/** @param {{ prompt: string, providerId: string, outputTokens: number, volume: number }} input */
export function routePrompt(input = defaults) {
  const analysis = inspectPrompt(input.prompt);
  const provider = providers.find(item => item.id === input.providerId);
  if (!provider || !Number.isInteger(input.outputTokens) || input.outputTokens < 1 || input.outputTokens > 2048
    || !Number.isInteger(input.volume) || input.volume < 1 || input.volume > 10000) {
    throw new RangeError('Choose a known provider, 1 to 2048 reply tokens, and 1 to 10000 requests.');
  }
  const tier = chooseTier(analysis.signals);
  const model = provider.models.find(item => item.tier === tier);
  const baseline = provider.models.find(item => item.tier === 'deep');
  if (!model || !baseline) throw new Error('This provider needs both the selected tier and a Deep model.');
  const inputTokens = Math.max(1, Math.ceil(analysis.characters / 4));
  const singleCost = (inputTokens * model.inputRate + input.outputTokens * model.outputRate) / 1000;
  const baselineCost = (inputTokens * baseline.inputRate + input.outputTokens * baseline.outputRate) / 1000;
  const winning = analysis.signals.filter(signal => signal.matched && signal.tier === tier);
  return {
    ...analysis, provider, model, tier, modelName: `${provider.name} ${tiers[tier]}`,
    reason: winning.length ? `${winning.map(signal => signal.label).join(' and ')} selected ${tiers[tier]}.`
      : 'No Build or Deep rules matched, so this policy selects Quick.',
    inputTokens, outputTokens: input.outputTokens, volume: input.volume,
    singleCost, baselineCost, batchCost: singleCost * input.volume,
    baselineBatchCost: baselineCost * input.volume, difference: (baselineCost - singleCost) * input.volume,
  };
}
