# Japanese corporate-number length and check digit

`identifier.jp-corporate-checksum` · official

## Why this matters

A Japanese corporate number has 13 digits. The 12-digit company registration number is its base for registered companies, not an interchangeable identifier. Numeric parsing can conceal an extra zero or whitespace before validation.

## What to do

Keep the value as a string. Check its raw shape, then apply the NTA formula to the 12-digit base. Use a separate registry lookup when you need to establish assignment, name, address, or status. Do not infer those facts from a check digit.

## Read the example

`identifier.jp-official-example` uses the NTA worked example `8700110005901`. Its base is `700110005901` and its check digit is `8`. Removing the first digit fails `identifier.jp-registration-number`. The synthetic `identifier.jp-zero-base` has check digit `9` and passes the arithmetic contract, but this suite makes no claim that it identifies a real entity.

## Contract

Accept 13 raw ASCII digits when the first digit equals 9 minus the weighted sum of the following 12 digits modulo 9; weights alternate 1 and 2 from the rightmost digit.

## Scope and limits

- Countries/territories: JP.
- Operations: `validate-jp-corporate-number`.
- Rule revision: 1
- Period or edition: NTA formula snapshot retrieved 2026-12-10; source PDFs do not state an edition date.

- No assignment or organization-type validation is performed.
- The 12-digit company registration number is a different identifier.
- Fullwidth normalization and whitespace trimming are excluded by the declared input policy.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [identifier.jp-official-example](../../cases/identifiers.json) | `"8700110005901"` | `{"kind":"equals","value":true}` |
| [identifier.jp-altered-check](../../cases/identifiers.json) | `"7700110005901"` | `{"kind":"equals","value":false}` |
| [identifier.jp-registration-number](../../cases/identifiers.json) | `"700110005901"` | `{"kind":"equals","value":false}` |
| [identifier.jp-too-long](../../cases/identifiers.json) | `"08700110005901"` | `{"kind":"equals","value":false}` |
| [identifier.jp-fullwidth](../../cases/identifiers.json) | `"８７００１１０００５９０１"` | `{"kind":"equals","value":false}` |
| [identifier.jp-whitespace](../../cases/identifiers.json) | `"8700110005901 "` | `{"kind":"equals","value":false}` |
| [identifier.jp-zero-base](../../cases/identifiers.json) | `"9000000000000"` | `{"kind":"equals","value":true}` |
| [identifier.jp-all-zero](../../cases/identifiers.json) | `"0000000000000"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 16 comparisons: 0 mismatches and 8 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

Inputs this contract rejects:

- [identifier.jp-altered-check](../../cases/identifiers.json): `"7700110005901"` → `false`
- [identifier.jp-registration-number](../../cases/identifiers.json): `"700110005901"` → `false`
- [identifier.jp-too-long](../../cases/identifiers.json): `"08700110005901"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: Page 1, check-digit formula and symbol definitions](https://www.houjin-bangou.nta.go.jp/documents/houjinbangounokousei.pdf)
  Accessed 2026-12-10. The 13-digit number has a leading check digit and a 12-digit base. Starting at the rightmost base digit, weights alternate 1 and 2; check digit is 9 minus weighted sum modulo 9.
  SHA-256: `f4f8a52e05ed4afb7f18bb0a301bf56918b9c3c6461cb3b95964718a833c1079`
- [official: Page 1, assumed base 700110005901](https://www.houjin-bangou.nta.go.jp/documents/checkdigit.pdf)
  Accessed 2026-12-10. NTA gives the illustrative base 700110005901 and calculates check digit 8, producing 8700110005901. This is an arithmetic example, not an assertion about a current company.
  SHA-256: `f792b5ff121dd152204058dfa31d976326a33ac6219a5f3aa1bb483567e7a5a7`
- [policy: Strict offline identifier profile](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md)
  Accessed 2026-12-10. Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.
  Source edition: Project identifier profile revision 1

[All rules](index.md) · [Understand the results](../results.md)
