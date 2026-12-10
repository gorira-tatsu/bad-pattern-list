# Check the selected UK numbering shape

`phone.gb-numbering-shape` · official

## Why this matters

A successful shape check is not proof that a phone number is assigned or reachable. Reserved drama numbers can have a valid numbering structure while deliberately representing no ordinary subscriber. Conversely, a correct country code and area code alone do not make a complete telephone number.

## What to do

Choose the validation level your product actually needs. Pattern validation can catch missing components, while proof of control needs a separate verification flow. Keep both a structurally acceptable reserved example and an incomplete example in regression tests. Avoid deriving a worldwide minimum length from a single London fixture.

## Read the example

`phone.uk-valid-pattern` supplies `+442079460018` and expects true. That boolean means the selected London numbering shape passes; it does not assert ownership or delivery. `phone.too-short` supplies only `+44 20` and expects false because the subscriber component is missing. The pair prevents conflating recognizable prefixes with complete numbers.

## Contract

Accept the reserved London example's numbering shape and reject an input containing only the country and area codes.

## Scope and limits

- Countries/territories: GB.
- Operations: `validate`.
- Rule revision: 1
- Period or edition: Ofcom plan with cited April 2025 changes and drama-number guidance accessed 2026-12-10.

- Reserved fiction numbers can satisfy the shape without being assigned subscribers.
- No universal minimum length is inferred for all countries or UK service categories.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.uk-valid-pattern](../../cases/phone.json) | `"+442079460018"` | `{"kind":"equals","value":true}` |
| [phone.too-short](../../cases/phone.json) | `"+44 20"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 4 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

Inputs this contract rejects:

- [phone.too-short](../../cases/phone.json): `"+44 20"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: B2.1-B2.2; Appendix A, London](https://www.ofcom.org.uk/siteassets/resources/documents/phones-telecoms-and-internet/information-for-industry/numbering/other/national-numbering-plan.pdf?v=401943#page=17)
  Accessed 2026-12-10. UK numbers normally have ten digits excluding national prefix 0; 020 identifies London.
- [official: Geographic area: London; Notes](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama)
  Accessed 2026-12-10. 020 7946 0000-0999 is a reserved drama range.
- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  Accessed 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.

[All rules](index.md) · [Understand the results](../results.md)
