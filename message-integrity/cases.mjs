import { createHmac } from 'node:crypto';
import { originalBody, changedBody, compactBody, demoKey, differentKey } from './fixtures.mjs';

// Generate test tags with Node's separate HMAC interface, not the function under test.
const tag = (body, key = demoKey()) => createHmac('sha256', key).update(body, 'utf8').digest('hex');
const valid = tag(originalBody);
const example = (name, body, tagHex, keyBytes, expected) => ({ name, body, tagHex, keyBytes, expected });
export const cases = [
  example('the original bytes and key verify', originalBody, valid, demoKey(), true),
  example('changed status fails with the original tag', changedBody, valid, demoKey(), false),
  example('equivalent JSON with different formatting fails', compactBody, valid, demoKey(), false),
  example('a different receiver key fails', originalBody, valid, differentKey(), false),
  example('a full-length forged tag fails', originalBody, '00'.repeat(32), demoKey(), false),
  example('a missing tag is rejected', originalBody, '', demoKey(), false),
  example('non-hex characters are rejected', originalBody, 'z'.repeat(64), demoKey(), false),
  example('a truncated tag is rejected', originalBody, valid.slice(0, 62), demoKey(), false),
  example('this contract does not accept a header prefix', originalBody, `sha256=${valid}`, demoKey(), false),
  example('uppercase hex encodes the same valid tag', originalBody, valid.toUpperCase(), demoKey(), true),
  example('an empty body can have a valid tag', '', tag(''), demoKey(), true),
  example('Unicode uses UTF-8 bytes', 'Réparation prête 🔧', tag('Réparation prête 🔧'), demoKey(), true),
  example('an added newline changes the bytes', originalBody + '\n', valid, demoKey(), false),
  example('leading spaces are not trimmed away', ' ' + originalBody, valid, demoKey(), false),
  example('a non-text body is rejected', null, valid, demoKey(), false),
  example('a body above the example limit is rejected', 'a'.repeat(4097), tag('a'.repeat(4097)), demoKey(), false),
  example('a string is not a key byte array', originalBody, valid, 'public-demo-key', false),
  example('this contract requires exactly 32 key bytes', originalBody, tag(originalBody, new Uint8Array(16)), new Uint8Array(16), false),
  example('the exact 4096-byte boundary verifies', 'a'.repeat(4096), tag('a'.repeat(4096)), demoKey(), true),
  example('the size limit counts UTF-8 bytes, not characters', '🔧'.repeat(1025), tag('🔧'.repeat(1025)), demoKey(), false),
];
