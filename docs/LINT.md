# Lint cases and rules

`bpl lint` checks the case collection's evidence and rule links. It does not analyze application source code or decide whether an upstream library is correct.

```sh
node dist/cli.js lint --strict
node dist/cli.js lint cases/phone-eu.json --format markdown
node dist/cli.js rules --output rules.json
node dist/cli.js lint local-cases --rules local-rules.json --strict
```

For stdin, use `-` explicitly. A custom rule catalog must be a JSON file; it cannot share stdin with cases.

```sh
node dist/cli.js cases --region CA --format ndjson \
  | node dist/cli.js lint - --input-format ndjson --strict
```

## Findings

| Code | Severity | Meaning |
| --- | --- | --- |
| `unknown-rule` | Error | `ruleId` is absent from the selected catalog. |
| `country-scope` | Error | The case's country metadata exceeds the linked rule's scope, or a general case references a region-specific rule. |
| `operation-scope` | Error | The operation is not declared by the linked rule. |
| `missing-rule` | Warning | A legacy or draft case has no rule link. |
| `unresolved-expectation` | Warning | The input is an observation without a reviewed expected value. |
| `missing-evidence` | Warning | The case has no source references. |

Exit 0 means no errors; warnings are allowed. Exit 1 means findings failed the check. `--strict` also treats warnings as a failed check. Exit 2 means malformed input, invalid options, or an I/O failure. Schema checks reject duplicate rule IDs and malformed source metadata before semantic linting.

Reports contain counts and findings with case ID, rule ID, code, severity, and message. `valid` indicates absence of errors; inspect warnings or use strict mode for release checks.

## Rule model

A rule has a stable ID, title, kind, assertion, scope, exceptions, and sources. Scope contains country codes, operations, and a human-readable period. The period describes applicability and source editions; the linter does not infer legal effective dates from prose. Every bundled case must pass strict lint, and each rule has [its own generated document](rules/index.md).

A case keeps its concrete input, expected value, and supporting sources. `ruleId` connects it to the shared contract. Results record the rule ID and the selected rule catalog hash. This allows rule changes to be distinguished from library behavior changes without introducing a general expression engine.

Use `standard`, `official`, `guidance`, and `policy` deliberately. A preferred display format or a nonempty field requirement is policy even when a standard describes the underlying representation. Source metadata establishes traceability, not automatic proof that the interpretation is correct. Human review still checks the assertion, exceptions, dates, and expected values.

## Add or change a rule

1. Add the assertion, scope, exceptions, and exact source sections to `rules/catalog.json`.
2. Link representative cases using `ruleId`. Include a normal example and relevant boundaries where safe, authoritative fixtures exist.
3. Derive expected values from the evidence before observing libraries. Document missing positive examples instead of inventing safe subscriber numbers.
4. Run strict lint and the comparisons. Investigate differences rather than rewriting expectations to match a library.
5. Regenerate rule pages and the test inventory with `node scripts/update-rules.mjs` and `node scripts/update-coverage.mjs`.

Custom catalogs use the same format. Pass `--rules file.json` to `run` or `lint`, or supply parsed rule objects to the API. An imported draft can omit `ruleId` and still run, but it cannot pass strict lint. See [the API](API.md) and [release checks](RELEASING.md).
