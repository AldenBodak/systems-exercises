# Build a destination check that parses the URL

An original exercise by Alden Bodak. All scenarios use fictional addresses. No address
is opened or fetched, and no packages, accounts, or API keys are required.

Tested with Node 22.23.4. Run:

```sh
node --test destination.test.mjs
```

Repair `matchesDestination(value)` in `matches-destination.mjs`. The starter trusts
any string containing `notes.harbor.example`. That text can appear in user info, a
different hostname, a path, a query, or a fragment.

## The contract

Return a boolean. Accept only a string, with 1 to 2048 UTF-16 code units (JavaScript
string length), that the supplied parser recognizes as an absolute HTTP or HTTPS URL.
Do not supply a base for relative addresses. Then require all of the following:

- The parsed scheme is `https:`.
- The parsed origin is exactly `https://notes.harbor.example`.
- Both parsed `username` and `password` are empty.

Use `parseWebUrl(value)` from `parse-url.mjs`. It returns a `URL` or null and handles
the type, length, scheme, and parse checks. The expected origin is exported from
`fixtures.mjs`. Compare parsed properties instead of splitting or searching the input.

The parser normalizes host casing, default port 443, and host encodings. It also handles
outer whitespace. This exercise accepts those normalized equivalents. A trailing dot,
different port, or extra subdomain does not match this exact rule. The length limit and
user-info restriction are choices for the exercise, not universal URL requirements.

## Check your repair

All 28 tests should pass after the repair. Then run:

```sh
node demo.mjs
node --test solution.test.mjs
```

The demo should print matches, does not match, does not match, matches.

On GitHub, the reference files are on the `solutions` branch of github.com/AldenBodak/systems-exercises.

`solution.mjs` is the complete reference used by the Lab. Try the exercise before
reading it.

## What the result means

A match means the parsed origin meets this rule, nothing more. The code doesn't check
DNS, certificates, who owns the site, its reputation, its content, or its redirects. A
query can name a later destination without changing the current origin. This isn't a
full redirect validator or a server-side request filter. Never turn the examples into
links that the demo opens automatically.

These explanations, fixtures, and tests were written independently. No course handouts,
assessment questions, lecture text, or images are included.

## References

- [MDN: URL constructor](https://developer.mozilla.org/en-US/docs/Web/API/URL/URL)
- [MDN: origin](https://developer.mozilla.org/en-US/docs/Web/API/URL/origin)
- [WHATWG URL Standard](https://url.spec.whatwg.org/)
