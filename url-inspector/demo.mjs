import { matchesDestination } from './matches-destination.mjs';
import { samples } from './fixtures.mjs';
for (const id of ['original', 'userinfo', 'port', 'normalized']) {
  const sample = samples.find(sample => sample.id === id);
  console.log(`${sample.label}: ${matchesDestination(sample.url) ? 'matches' : 'does not match'}`);
}
