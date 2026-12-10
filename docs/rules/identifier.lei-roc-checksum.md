# LEI raw ROC allocation shape and check digits

`identifier.lei-roc-checksum` · policy

## Why this matters

A checksum catches some transcription errors. It cannot establish that an entity exists or that an LEI is active. A parser can also accept a different input policy from the application, such as lowercase letters or padding.

## What to do

Store the raw identifier as a string with its scheme. Choose normalization separately from validation. This contract uses the ROC `00` reserved-position allocation shape, not every historical LEI. Consult a dated GLEIF record for assignment and status. The native reference computes the expected two digits rather than relying only on the full-code remainder.

## Read the example

`identifier.lei-check-99` supplies `99990000000000009399` and expects `false`. Its computed check pair is `02`; replacing it with `99` adds 97 and leaves the full-code remainder unchanged. `identifier.lei-synthetic-checksum` expects `true` for a synthetic arithmetic fixture without claiming a registered entity. `identifier.lei-lowercase` illustrates the strict raw-input policy, not a claim that normalization is always wrong.

## Contract

Accept exactly 20 uppercase ASCII alphanumeric characters with positions 5-6 equal to 00 and final two decimal digits equal to the generated ISO 7064 MOD 97-10 check pair. Do not normalize or query a registry.

## Scope and limits

- Countries/territories: general.
- Operations: `validate-lei`.
- Rule revision: 1
- Period or edition: Project revision 1, adopted 2026-12-10; ROC allocation shape only, not a validator for all historical LEI assignments.

- Legacy assignments outside this selected 00-reserved allocation profile are not covered.
- Prefix assignment, entity existence, registration status, and ownership require separate registry evidence.
- The uppercase/no-trimming rule is a declared input policy.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [identifier.lei-official-example](../../cases/identifiers.json) | `"506700GE1G29325QX363"` | `{"kind":"equals","value":true}` |
| [identifier.lei-altered-check](../../cases/identifiers.json) | `"506700GE1G29325QX364"` | `{"kind":"equals","value":false}` |
| [identifier.lei-short](../../cases/identifiers.json) | `"506700GE1G29325QX36"` | `{"kind":"equals","value":false}` |
| [identifier.lei-long](../../cases/identifiers.json) | `"506700GE1G29325QX3630"` | `{"kind":"equals","value":false}` |
| [identifier.lei-lowercase](../../cases/identifiers.json) | `"506700ge1g29325qx363"` | `{"kind":"equals","value":false}` |
| [identifier.lei-padded](../../cases/identifiers.json) | `" 506700GE1G29325QX363 "` | `{"kind":"equals","value":false}` |
| [identifier.lei-reserved-position](../../cases/identifiers.json) | `"99990100000000000034"` | `{"kind":"equals","value":false}` |
| [identifier.lei-check-99](../../cases/identifiers.json) | `"99990000000000009399"` | `{"kind":"equals","value":false}` |
| [identifier.lei-synthetic-checksum](../../cases/identifiers.json) | `"99990000000000000087"` | `{"kind":"equals","value":true}` |
| [identifier.lei-all-zero](../../cases/identifiers.json) | `"00000000000000000000"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 20 comparisons: 4 mismatches and 0 unsupported results.

| Sample | Adapter | Expected | Observed |
| --- | --- | --- | --- |
| identifier.lei-lowercase | parse-lei | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| identifier.lei-padded | parse-lei | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| identifier.lei-reserved-position | parse-lei | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| identifier.lei-check-99 | parse-lei | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |

Inputs this contract rejects:

- [identifier.lei-altered-check](../../cases/identifiers.json): `"506700GE1G29325QX364"` → `false`
- [identifier.lei-short](../../cases/identifiers.json): `"506700GE1G29325QX36"` → `false`
- [identifier.lei-long](../../cases/identifiers.json): `"506700GE1G29325QX3630"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: The LEI: code structure, characters 1-20](https://www.leiroc.org/lei.htm)
  Accessed 2026-12-10. The selected ROC allocation shape has reserved 00 at positions 5-6 and two MOD 97-10 check digits. This profile does not cover legacy assignments with another shape.
  SHA-256: `69afae127cc14ca9397913ee2c198c6c2c18c45c21b3d303692ae66d50406f2d`
- [official: Generating a Check Digit, steps 1-5 and Table I](https://www.consumerfinance.gov/rules-policy/regulations/1003/2026-01-07/c/)
  Accessed 2026-12-10. This official reproduction of ISO/IEC 7064 MOD 97-10 maps A-Z to 10-35, appends 00, and subtracts the modulo-97 remainder from 98. It explains the arithmetic, not which LEI prefixes are assigned.
  Source edition: 12 CFR 1003 Appendix C, 2026-01-07 version; ISO/IEC 7064:2003 algorithm
  SHA-256: `8c8f41e7935f7dd2229c48b91ffabf27fd56855cfca2afe8a0ff32b896a7f246`
- [policy: Strict offline identifier profile](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md)
  Accessed 2026-12-10. Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.
  Source edition: Project identifier profile revision 1

[All rules](index.md) · [Understand the results](../results.md)
