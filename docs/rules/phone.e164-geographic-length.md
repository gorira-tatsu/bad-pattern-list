# Limit an E.164 geographic number to 15 digits

`phone.e164-geographic-length` · standard

## Why this matters

A database field that accepts arbitrarily long digit strings can preserve malformed international numbers without noticing. The cited E.164 geographic-number contract has a 15-digit maximum covering the country code and national significant number together. Counting only the subscriber component misses that boundary.

## What to do

Count significant decimal digits after interpreting allowed field separators; the leading + is notation rather than a digit. Enforce the international maximum alongside the relevant national rules. Do not infer that a value is valid merely because it fits within 15 digits: country-specific prefix and length constraints still matter, and assignment requires different evidence.

## Read the example

`phone.overlong-international` supplies `+44207946001812345`, which contains 17 digits after the +, and expects false. It intentionally exceeds the limit without relying on a disputed or changing calling-code allocation. The expected false means rejection under this validation contract, not an ownership or live-network lookup.

## Contract

Reject the selected geographic international number when its country code and national significant number exceed the E.164 15-digit maximum.

## Scope and limits

- Countries/territories: general.
- Operations: `validate`.
- Rule revision: 1
- Period or edition: ITU-T E.164 February 2026, Annex A section A.3.1.1.

- This case concerns the cited geographic E.164 category.
- A length within the maximum does not establish a valid national number.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.overlong-international](../../cases/phone.json) | `"+44207946001812345"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 2 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

Inputs this contract rejects:

- [phone.overlong-international](../../cases/phone.json): `"+44207946001812345"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [standard: ITU-T E.164 (02/2026), A.3.1.1](https://www.itu.int/rec/dologin_pub.asp?id=T-REC-E.164-202602-I!!PDF-E&lang=e&type=items)
  Accessed 2026-12-10. Geographic-area international numbers have at most 15 digits.
- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  Accessed 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.

[All rules](index.md) · [Understand the results](../results.md)
