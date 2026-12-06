# Build an HMAC verifier for webhook messages

An original message integrity exercise for Alden Bodak's Lab and Learn.
The message is made up and the keys are public on purpose. Never use them in a service.

Tested with Node 22.23.4. No packages, credentials, network access, or install step are needed.

## Your task

Repair `verifyMessage(body, tagHex, keyBytes)` in `verify-message.mjs`.
The starter only checks whether the tag has the right format. It is intentionally unsafe.
Return a promise resolving to a boolean and leave the inputs unchanged.

- `body` must be a string with at most 4096 UTF-8 bytes. The empty string is allowed.
- `tagHex` must be exactly 64 hex characters, upper or lower case, without spaces or a prefix.
- `keyBytes` must be a `Uint8Array` of exactly 32 bytes for this exercise.
- Invalid input returns false. For valid input, verify the received HMAC-SHA-256 tag
  against the exact received text bytes using Web Crypto.
- Do not trim, parse, normalize, or reformat the body. Do not create a new tag and
  verify that instead of the one received.

The supplied `crypto.mjs` provides:

- `messageBytes(body)`: encode UTF-8; throws for non-text or oversized input.
- `decodeTag(tagHex)`: decode a full tag to bytes, or return null for a bad format.
- `importHmacKey(keyBytes, usages)`: import a non-extractable HMAC-SHA-256 key.
  Use `['verify']` for verification.

Call `crypto.subtle.verify('HMAC', key, receivedTagBytes, receivedBodyBytes)` for the
decision. A cryptographic API failure should not become a successful verification.
The example's 32-byte key and size limits are its contract, not universal HMAC limits.

## Run it

```sh
node --test verification.test.mjs
# Repair verify-message.mjs, then rerun the tests.
node demo.mjs
```

Eleven of 20 starter tests fail. After the repair, all 20 should pass. The demo prints
verified, rejected, rejected, verified. The final replay verifies because this function
does not track delivery history or freshness.

On GitHub, the reference files are on the `solutions` branch of github.com/AldenBodak/systems-exercises.

The reference in `solution.mjs` matches the Lab implementation. Run it with
`node --test solution.test.mjs`. Tests generate their tags using Node's HMAC API,
independently of your Web Crypto verifier.

## Scope

This is one verification step, not a whole webhook receiver. HMAC doesn't encrypt
anything or prove which person sent a message: anyone with the shared key can make a
tag. A deployed receiver keeps the secret server-side, keeps the exact bytes its provider
specifies, checks the event before acting, and handles duplicate deliveries. This
example uses a bare hex tag instead of a provider's signature header.

Public references:
- https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/verify
- https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries
