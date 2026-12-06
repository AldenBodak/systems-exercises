import { canAccess } from './can-access.mjs';
import { samples, makeRequest } from './fixtures.mjs';
for (const sample of samples) {
  const { user, action, resource } = makeRequest(sample.settings);
  console.log(`${sample.label}: ${canAccess(user, action, resource) ? 'allowed' : 'denied'}`);
}
