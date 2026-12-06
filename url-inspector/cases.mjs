import { expectedOrigin } from './fixtures.mjs';
import { maxLength } from './parse-url.mjs';
const exactLimit = `${expectedOrigin}/${'a'.repeat(maxLength - expectedOrigin.length - 1)}`;

// Expected decisions are authored independently of the implementation under test.
export const cases = [
  { name: 'the expected HTTPS address', value: `${expectedOrigin}/board`, expected: true },
  { name: 'a path, query, and fragment on the expected origin', value: `${expectedOrigin}/board?view=week#repairs`, expected: true },
  { name: 'host casing is normalized', value: 'HTTPS://NOTES.HARBOR.EXAMPLE/board', expected: true },
  { name: 'explicit default port 443 has the same origin', value: `${expectedOrigin}:443/board`, expected: true },
  { name: 'familiar text before @ does not name the host', value: 'https://notes.harbor.example@accounts.example/board', expected: false },
  { name: 'user info on the expected host is rejected by this rule', value: 'https://reader:fictional@notes.harbor.example/board', expected: false },
  { name: 'a password without a username is still user info', value: 'https://:fictional@notes.harbor.example/board', expected: false },
  { name: 'extra hostname labels at the end do not match', value: 'https://notes.harbor.example.accounts.example/board', expected: false },
  { name: 'an extra prefix does not match', value: 'https://not-notes.harbor.example/board', expected: false },
  { name: 'subdomains are not implicitly included', value: 'https://files.notes.harbor.example/board', expected: false },
  { name: 'a name in the path does not change the host', value: 'https://accounts.example/notes.harbor.example', expected: false },
  { name: 'a name in the query does not change the host', value: 'https://accounts.example/?next=https://notes.harbor.example', expected: false },
  { name: 'a name in the fragment does not change the host', value: 'https://accounts.example/#https://notes.harbor.example', expected: false },
  { name: 'a non-default port changes the origin', value: `${expectedOrigin}:8443/board`, expected: false },
  { name: 'HTTP is not the expected HTTPS origin', value: 'http://notes.harbor.example/board', expected: false },
  { name: 'executable schemes are outside the contract', value: 'javascript:void("notes.harbor.example")', expected: false },
  { name: 'a blob origin is not enough to permit its scheme', value: 'blob:https://notes.harbor.example/fictional-id', expected: false },
  { name: 'a relative address needs a base that is not supplied', value: '//notes.harbor.example/board', expected: false },
  { name: 'an invalid port cannot be parsed', value: `${expectedOrigin}:70000/board`, expected: false },
  { name: 'a null input is rejected', value: null, expected: false },
  { name: 'an empty input is rejected', value: '', expected: false },
  { name: 'the exact length boundary is accepted', value: exactLimit, expected: true },
  { name: 'input beyond the length limit is rejected', value: exactLimit + 'a', expected: false },
  { name: 'a trailing dot is different under this exact origin rule', value: 'https://notes.harbor.example./board', expected: false },
  { name: 'host percent encoding is normalized by the parser', value: 'https://%6eotes.harbor.example/board', expected: true },
  { name: 'a Unicode hostname is parsed but does not match this origin', value: 'https://bücher.example/board', expected: false },
  { name: 'a query on the expected origin does not follow its possible redirect', value: `${expectedOrigin}/open?next=https://accounts.example`, expected: true },
  { name: 'outer whitespace is handled by the URL parser', value: `  ${expectedOrigin}/board  `, expected: true },
];
