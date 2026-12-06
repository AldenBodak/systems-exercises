import { parseWebUrl } from './parse-url.mjs';
import { expectedOrigin } from './fixtures.mjs';

/** A narrow teaching rule, not a verdict on website safety or a network access guard. */
export function matchesDestination(value) {
  const url = parseWebUrl(value);
  return url !== null
    && url.protocol === 'https:'
    && url.origin === expectedOrigin
    && url.username === ''
    && url.password === '';
}
