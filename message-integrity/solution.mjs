import { decodeTag, importHmacKey, messageBytes } from './crypto.mjs';

/** Verify the received tag against the exact UTF-8 text. No trimming or JSON parsing. */
export async function verifyMessage(body, tagHex, keyBytes) {
  if (!(keyBytes instanceof Uint8Array) || keyBytes.length !== 32) return false;
  const tag = decodeTag(tagHex);
  if (!tag) return false;
  let bytes;
  try { bytes = messageBytes(body); } catch { return false; }
  const key = await importHmacKey(keyBytes, ['verify']);
  return globalThis.crypto.subtle.verify('HMAC', key, tag, bytes);
}
