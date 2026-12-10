# Validate a whole nonempty phone field

`phone.full-field-validation` · policy

## Why this matters

Finding a recognizable number somewhere inside text is different from validating a phone field. A permissive extraction API may successfully read a number from a sentence while a signup form should reject that entire value. Choosing the wrong API can accept surrounding instructions or accidental pasted text.

## What to do

Use a whole-field parsing or validation mode when the field is supposed to contain one complete number. Handle optionality at the form boundary: this operation intentionally rejects empty input, but that does not require every application to make phone numbers mandatory. Keep extraction as a separate feature with a separate contract.

## Read the example

`phone.prose-extraction` supplies `Call +44 20 7946 0018 now` and expects false. The embedded number is recognizable; the failure is the surrounding prose under this policy. `phone.empty` also expects false. These booleans express field acceptance, not whether a person exists or controls a telephone.

## Contract

Reject an empty value and prose surrounding a recognizable phone number under the complete-field validation contract.

## Scope and limits

- Countries/territories: general.
- Operations: `validate`.
- Rule revision: 1
- Period or edition: Version 1 project field policy, adopted 2026-12-10.

- An extraction API may correctly return a number from prose under a different contract.
- Optional form fields are outside this operation.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.empty](../../cases/phone.json) | `""` | `{"kind":"equals","value":false}` |
| [phone.prose-extraction](../../cases/phone.json) | `"Call +44 20 7946 0018 now"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 4 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

Inputs this contract rejects:

- [phone.empty](../../cases/phone.json): `""` → `false`
- [phone.prose-extraction](../../cases/phone.json): `"Call +44 20 7946 0018 now"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  Accessed 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.
- [official: Geographic area: London; Notes](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama)
  Accessed 2026-12-10. 020 7946 0000-0999 is a reserved drama range.

[All rules](index.md) · [Understand the results](../results.md)
