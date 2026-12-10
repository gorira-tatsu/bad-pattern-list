# Comparison methodology

Compare observable behavior under a declared contract. A library's popularity, language, or marketing description is not evidence that it handles a case.

## A case records

- Stable ID and domain.
- The mistaken assumption and a minimal input or sequence.
- Operation: parse, format, validate, normalize, serialize, or a named stateful action.
- Context: locale, timezone, country, calendar, unit, and application policy as applicable.
- Expected output or property, with the reason and supporting sources.
- Each source has a kind (standard, official data, guidance, or project policy), an exact section/heading, a URL, an access date, and an explanation of the rule.
- Explain how that rule supports this case. Do not use agreement between libraries as the source of truth.
- Source access date, reuse terms, and whether the input is synthetic.
- Preconditions and unsupported situations.

An expectation can be exact output, preservation, round-trip behavior, rejection, or another explicitly defined property. Library agreement alone does not establish correctness.

## A run records

Case ID and revision, adapter revision, package and transitive dependency versions, configuration, runtime, OS where relevant, locale, timezone, metadata versions, execution time, actual output, and errors. Use a lockfile and fixed seeds for generated cases.

Do not repair inputs inside adapters unless that transformation is the documented operation being tested. Record transformations. Identify libraries sharing the same engine or metadata.

## Keep three kinds of version separate

| Field | What it identifies | Example |
| --- | --- | --- |
| Adapter package version and artifact SHA-256 | Executed library bytes | `lossless-json` 4.3.4 and its npm tarball digest |
| Rule `revision` and case `ruleRevision` | Reviewed project contract | Both are `"1"`; lint rejects a case pinned to another revision |
| Source `edition`, `contentSha256`, and `accessed` | Standard edition or retrieved data/document bytes | RFC 8259 (2017), or an NTA PDF with a byte hash and retrieval date |

The bundled rules start at revision `1`. This is a project baseline, not the first historical edition of each standard. Increment a rule revision when its assertion, scope, or exceptions change. Review linked expectations before changing their `ruleRevision`. CI checks these contract changes against the base commit. It does not prove the new expectation is correct.

Refreshes of source access dates or source snapshots do not by themselves require a contract revision. Review the source change first. A document hash detects changed bytes, not whether a legal rule changed. When no reliable edition is available, record the retrieval date and actual content hash without inventing a version. Dataset snapshots follow the same fields; the current identifier cases test checksums, not live registry status.

Reports embed the selected rules, case data and source metadata, alongside `rulesHash`, `datasetHash` and package provenance. This separates a library upgrade from an evidence change. Older external cases without revision fields remain readable; lint warns when they reference a versioned rule without pinning its revision.

## Result states

| State | Meaning |
| --- | --- |
| Match | Observed behavior satisfies the reviewed expectation |
| Mismatch | The operation is supported but behavior violates the expectation |
| Unsupported | The implementation does not claim to support the operation or input class |
| Execution error | The adapter or execution failed; report the error and origin |
| Unresolved | The expectation lacks enough evidence or depends on an unsettled policy |
| Not run | No execution evidence exists |

Expected rejection or an expected exception can be a match. A timeout is an execution error, not an unsupported case. Never infer a pass from an absent result.

Publish coverage separately from matching behavior. Compare only equivalent operations and policies. Any rate must show its numerator, denominator, excluded cases, and dataset revision; it is not a global accuracy estimate.

## Sources and data

Prefer standards, official documentation, and maintained primary sources. Keep links, access dates, and relevant versions. Explain facts in original wording; do not copy an article or fixture collection without checking reuse rights.

Project-authored code and cases are MIT licensed. Imported material retains its own license and attribution, recorded next to the imported data. A public URL is not permission to redistribute.

Use synthetic or officially reserved personal data. Keep original input when normalization is the subject of the test. Documentation is English; multilingual fixture values are intentional.

## Safe and reproducible execution

Default runs must work offline after dependency installation. Network-dependent experiments require separate opt-in configuration and must be labeled accordingly. Do not probe real phone numbers, mailboxes, payment systems, or third-party services.

Bound execution time, memory, output size, and concurrency. Isolate hostile regex, parser, filesystem, and stateful scenarios from the host and from each other.

Keep observed results separate from reviewed expectations. CI should detect harness failures and report behavioral changes without silently rewriting baselines. A known upstream mismatch can remain a published finding.

## Standards and project policy

A standard applies within its stated scope. RFC 3966 specifies tel URIs, not every form field. W3C name guidance does not define which names are real. Fullwidth digit conversion, exact display punctuation, and preserve-original behavior are declared policies when a standard does not require them.

The executable cases carry their evidence. Domain notes in [phone](evidence/phone.md), [dates](evidence/date.md), and [names](evidence/name.md) explain the mapping and limitations. Backlog references in [the catalog](CATALOG.md) are not completed conformance tests.
