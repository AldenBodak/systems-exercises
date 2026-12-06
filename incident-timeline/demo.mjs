import { assessRequest } from './assess-request.mjs';
import { scenarios } from './fixtures.mjs';
for (const id of ['late', 'missing', 'nearby', 'conflicting']) {
  const scenario = scenarios.find(item => item.id === id);
  const result = assessRequest(scenario.records, 'req-41');
  console.log(`${id}: ${result.status}; evidence: ${result.evidenceIds.join(', ') || 'none'}`);
}
