import { stepWindow } from './step-window.mjs';
import { createWindowState } from './window-input.mjs';
import { makeTraffic } from './fixtures.mjs';
const config = { limit: 4, windowMs: 10000 };
for (const pattern of ['steady', 'boundary', 'recovery', 'two-callers']) {
  let state = createWindowState(config), accepted = 0;
  const traffic = makeTraffic(pattern, config);
  for (const request of traffic) {
    const result = stepWindow(state, request); state = result.state;
    if (result.allowed) accepted++;
  }
  console.log(`${pattern}: ${accepted} accepted / ${traffic.length - accepted} limited`);
}
