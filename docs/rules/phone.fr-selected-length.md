# Apply the selected French geographic length

`phone.fr-selected-length` · official

## Why this matters

A familiar prefix does not make a truncated number complete. The selected metropolitan French fixture is one digit short even though it begins with the documented audiovisual root. Accepting a parser’s partial recognition can therefore conceal a typing error.

## What to do

Check the full national-format length for this specific category after handling the field’s permitted separators. Keep the metropolitan scope explicit instead of applying the same condition to all overseas or special-service numbers. The reserved audiovisual root supports safe fixtures; it does not turn every nearby string into an assigned subscriber number.

## Read the example

`phone.fr-truncated` supplies `019900000` with FR context and expects false. It contains nine national-format digits instead of the ten required by the selected fixture contract. The positive normalization examples retain the complete suffix. Here false means structural rejection, while successful formatting elsewhere demonstrates representation only; neither operation establishes ownership or reachability.

## Contract

Reject the selected metropolitan 01 99 00 fixture when the national-format input is one digit short of ten digits.

## Scope and limits

- Countries/territories: FR.
- Operations: `validate`.
- Rule revision: 1
- Period or edition: ARCEP adopted plan version January 1, 2026.

- This is not a rule for every French overseas or special-service number.
- Reserved audiovisual roots are not proof of subscriber assignment.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.fr-truncated](../../cases/phone-eu.json) | `"019900000"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 2 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

Inputs this contract rejects:

- [phone.fr-truncated](../../cases/phone-eu.json): `"019900000"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: Annex 1, plan version 1 January 2026, Numéros pour œuvres audiovisuelles, printed pages 54-55/67; general number formats](https://www.arcep.fr/uploads/tx_gsavis/25-2215.pdf)
  Accessed 2026-12-10. The 01 99 00 root is reserved for audiovisual fiction. Metropolitan international notation uses +33 without the national prefix 0.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  Accessed 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

[All rules](index.md) · [Understand the results](../results.md)
