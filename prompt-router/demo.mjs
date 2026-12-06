import { defaults, routePrompt } from './routing.mjs';
const result = routePrompt({ ...defaults, prompt: 'Write TypeScript for a distributed queue.' });
console.log(`Tier: ${result.tier}`);
console.log(`Model: ${result.modelName}`);
console.log(`Reason: ${result.reason}`);
console.log(`Fictional batch difference: ${result.difference} credits`);
