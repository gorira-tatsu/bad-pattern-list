# Apply Spain's geographic number length

`phone.es-geographic-length` · official

## Why this matters

Adding or removing a digit should not be hidden by recognizing a plausible area prefix. The selected Spanish geographic category has nine national digits and no national trunk prefix. Reusing another country’s leading-zero or length convention can therefore corrupt the check.

## What to do

Validate the declared geographic category with ES context and count its national digits. Pair the eight-digit and ten-digit fixtures to exercise both sides of the nine-digit boundary. Keep emergency short codes and other service categories outside this assertion; the rule is deliberately narrower than “all Spanish phone numbers have nine digits.”

## Read the example

`phone.es-geographic-one-short` supplies `91222222` and expects false because it has eight digits. The paired `9122222222` value is one digit too long. Both are synthetic rejection cases, not positive subscriber examples. Their false results describe the selected validation contract and say nothing about a person’s identity, ownership, or reachability.

## Contract

Reject the selected geographic national number when it contains eight or ten digits instead of nine.

## Scope and limits

- Countries/territories: ES.
- Operations: `validate`.
- Rule revision: 1
- Period or edition: BOE national numbering-plan annex cited in the fixtures, accessed 2026-12-10.

- The rule is not a universal length constraint for short codes or every service category.
- Only invalid boundaries are tested.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.es-geographic-one-short](../../cases/phone-eu.json) | `"91222222"` | `{"kind":"equals","value":false}` |
| [phone.es-geographic-one-long](../../cases/phone-eu.json) | `"9122222222"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 4 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

Inputs this contract rejects:

- [phone.es-geographic-one-short](../../cases/phone-eu.json): `"91222222"` → `false`
- [phone.es-geographic-one-long](../../cases/phone-eu.json): `"9122222222"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: Annex, Plan nacional de numeración telefónica, sections 4.1-4.2, 5.1 and 6.1](https://www.boe.es/buscar/act.php?id=BOE-A-2004-21841)
  Accessed 2026-12-10. Ordinary geographic numbers use nine national digits. Short codes and separately designated services have exceptions; these fixtures use the geographic 91 prefix.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  Accessed 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

[All rules](index.md) · [Understand the results](../results.md)
