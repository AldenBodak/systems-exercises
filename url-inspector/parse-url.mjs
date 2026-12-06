export const maxLength = 2048;

/** Parse locally, without a base URL, DNS lookup, fetch, or navigation. */
export function parseWebUrl(value) {
  if (typeof value !== 'string' || value.length === 0 || value.length > maxLength) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url : null;
  } catch {
    return null;
  }
}
