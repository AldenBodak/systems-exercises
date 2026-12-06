# Build an export-outcome check from messy logs

An original exercise by Alden Bodak. All notebook export records are fictional.
No real logs, school materials, accounts, packages, or network calls are involved.

Tested with Node 22.23.4. From this directory, run:

```sh
node --test assessment.test.mjs
```

The starter uses the first completed or failed outcome anywhere in a collection.
Eighteen of the 25 cases fail. Repair `assessRequest(records, requestId)` in
`assess-request.mjs` without changing the tests or fixtures.

## The contract

Return `{ status, evidenceIds }`, using these exact rules:

1. If `records` is not an array, or `requestId` is not a nonblank string, return
   `{ status: 'unknown', evidenceIds: [] }`. Nonblank means `trim()` is not empty.
   Do not otherwise trim, normalize, or coerce IDs.
2. Keep only non-null object records with a nonblank string `id`, an exact
   `requestId` match, `source: 'exporter'`, and `event: 'export.finished'`.
3. An eligible outcome is exactly `completed` or `failed`. Ignore other outcomes
   and malformed records.
4. No eligible outcome gives `unknown`. Only completed gives `completed`. Only
   failed gives `failed`. Both kinds give `conflicting`, regardless of timestamps
   or array order.
5. Return all eligible record IDs, deduplicated with a Set and sorted with the
   default JavaScript string `sort()`. Do not change the input array or records.

These are ordinary data objects, not hostile proxies or objects with getters.
Timestamps and messages are display fields. They do not participate in this rule.
A repeated ID is listed once; conflicting content is still conflicting even if
the two records reuse that ID. IDs are references, not chronology.

## Check the repair

All 25 cases should pass. Then run:

```sh
node demo.mjs
node --test solution.test.mjs
```

Expected demo output after repair:

```text
late: completed; evidence: L4
missing: unknown; evidence: none
nearby: unknown; evidence: none
conflicting: conflicting; evidence: X2, X3
```

On GitHub, the reference files are on the `solutions` branch of github.com/AldenBodak/systems-exercises.

`solution.mjs` is a snapshot of the Lab's function. `fixtures.mjs` supplies the
same fictional cases. Try the exercise before reading the reference.

## Say only what the records support

This summarizes the records you give it. It can't tell whether they're authentic,
complete, or accurate. A completion record doesn't mean the file was downloaded, and a
missing record doesn't mean the export never happened. The fixtures assume one export
attempt per request ID, which a real investigation would need to confirm. A gateway
timeout describes a response, not how the export ended.

The Lab can filter sources and switch between source-reported time and collector
arrival time. Filtering changes the available evidence. Sorting changes only its
display. Do not resolve conflicting claims by picking the latest timestamp.

## Public references

- [OpenTelemetry's log data model](https://opentelemetry.io/docs/specs/otel/logs/data-model/) distinguishes source and observation timestamps.
- [OWASP's logging guidance](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) discusses event context and the trust placed in collected records.
