import { decodeTag } from './crypto.mjs';

/** Intentionally incomplete teaching code: a well-formed tag is not proof. */
export async function verifyMessage(body, tagHex, keyBytes) {
  return decodeTag(tagHex) !== null;
}
