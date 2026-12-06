export const maxBytes = 4096;
const encoder = new TextEncoder();

/** The demo works with UTF-8 text, not arbitrary HTTP request bytes. */
export function messageBytes(body) {
  if (typeof body !== 'string') throw new TypeError('Use a text message.');
  const bytes = encoder.encode(body);
  if (bytes.length > maxBytes) throw new RangeError(`Keep the message to ${maxBytes} UTF-8 bytes or fewer.`);
  return bytes;
}

export function hex(bytes) {
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}

/** This example accepts a full SHA-256 tag as 64 hex characters, with no prefix. */
export function decodeTag(value) {
  if (typeof value !== 'string' || !/^[a-f0-9]{64}$/i.test(value)) return null;
  return Uint8Array.from(value.match(/../g), pair => Number.parseInt(pair, 16));
}

/** @param {Uint8Array} bytes @param {KeyUsage[]} usages */
export function importHmacKey(bytes, usages) {
  if (!(bytes instanceof Uint8Array) || bytes.length !== 32) throw new TypeError('This example requires a 32-byte key.');
  return globalThis.crypto.subtle.importKey('raw', new Uint8Array(bytes), { name: 'HMAC', hash: 'SHA-256' }, false, usages);
}

export async function digestMessage(body) {
  return hex(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256', messageBytes(body))));
}

export async function signMessage(body, keyBytes) {
  const bytes = messageBytes(body);
  const key = await importHmacKey(keyBytes, ['sign']);
  return hex(new Uint8Array(await globalThis.crypto.subtle.sign('HMAC', key, bytes)));
}
