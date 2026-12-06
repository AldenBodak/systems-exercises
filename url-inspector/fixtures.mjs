// Original fictional examples. These addresses are never opened by the demo.
export const expectedOrigin = 'https://notes.harbor.example';
export const samples = [
  { id: 'original', label: 'Expected destination', url: `${expectedOrigin}/board?view=week#repairs` },
  { id: 'userinfo', label: 'Name before the @', url: 'https://notes.harbor.example@accounts.example/board' },
  { id: 'subdomain', label: 'A longer hostname', url: 'https://notes.harbor.example.accounts.example/board' },
  { id: 'query', label: 'Name in the query', url: 'https://accounts.example/open?next=https%3A%2F%2Fnotes.harbor.example' },
  { id: 'port', label: 'A different port', url: 'https://notes.harbor.example:8443/board' },
  { id: 'normalized', label: 'Uppercase and port 443', url: 'HTTPS://NOTES.HARBOR.EXAMPLE:443/board' },
  { id: 'unicode', label: 'A Unicode hostname', url: 'https://bücher.example/board' },
];
export const defaultUrl = samples[1].url;
