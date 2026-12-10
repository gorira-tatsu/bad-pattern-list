# Require subscriber digits after a German area code

`phone.de-area-subscriber` · official

## Why this matters

An area code can be recognizable without being a complete telephone number. A parser that identifies Berlin from 030 has only determined a geographic prefix. Treating that partial recognition as field validation lets users submit an input with no subscriber component.

## What to do

Validate the entire subscriber-number field after supplying DE context. Do not replace the missing-component check with one fixed length for all German geographic numbers: this fixture establishes only that the area code alone is insufficient. Keep parsing metadata separate from the final boolean your form uses to accept or reject input.

## Read the example

`phone.de-area-only` supplies `030` and expects false. The 0 is the national prefix and 30 identifies the selected Berlin area; no subscriber digits follow. False expresses this complete-field validation requirement, not a failed call or ownership lookup. The separate Berlin drama-range formatting cases contain subscriber digits and exercise a different operation.

## Contract

Reject the selected Berlin input containing only its national prefix and area code.

## Scope and limits

- Countries/territories: DE.
- Operations: `validate`.
- Rule revision: 1
- Period or edition: Bundesnetzagentur numbering references accessed 2026-12-10, as identified in the fixture.

- This does not impose one fixed length on all German geographic numbers.
- The case does not test every German service category.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.de-area-only](../../cases/phone-eu.json) | `"030"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 2 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

Inputs this contract rejects:

- [phone.de-area-only](../../cases/phone-eu.json): `"030"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: Ortsnetzrufnummern, Berlin row](https://bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/DramaNumbers/artikel.html)
  Accessed 2026-12-10. Berlin drama range: (0)30 23125 000 through 999; permanently not assigned to subscribers.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  Accessed 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

[All rules](index.md) · [Understand the results](../results.md)
