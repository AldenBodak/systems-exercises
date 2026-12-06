import { verifyMessage } from './verify-message.mjs';
import { signMessage } from './crypto.mjs';
import { originalBody, changedBody, compactBody, demoKey } from './fixtures.mjs';
const tag = await signMessage(originalBody, demoKey());
for (const [name, body] of [['Original', originalBody], ['Changed', changedBody], ['Reformatted', compactBody], ['Replay of original', originalBody]]) {
  console.log(`${name}: ${await verifyMessage(body, tag, demoKey()) ? 'verified' : 'rejected'}`);
}
