# Accept fullwidth digits by explicit policy

`phone.fullwidth-digits` · policy

## Why this matters

People can enter decimal digits using fullwidth characters, particularly through East Asian input methods. An ASCII-only gate can reject a value that a product intended to accept. Yet accepting those characters is an application choice; Unicode’s compatibility mapping does not require every phone parser to perform it.

## What to do

Decide whether your phone field accepts U+FF10–U+FF19 and test that decision explicitly. If supported, preserve the original entry when useful and apply the documented digit mapping during phone normalization. Do not extend this decision automatically to personal names or unrelated identifiers, where compatibility normalization may change meaningful text.

## Read the example

`phone.fullwidth` supplies `０２０ ７９４６ ００１８` with GB context and expects the ASCII representation `+442079460018`. This combines the declared fullwidth-input policy with UK trunk-prefix handling. The result measures that transformation only; it does not prove subscriber assignment, ownership, or reachability.

## Contract

Map the selected fullwidth decimal digits to ASCII and normalize the UK fixture according to its stated country context.

## Scope and limits

- Countries/territories: GB.
- Operations: `e164`.
- Rule revision: 1
- Period or edition: Unicode 18.0 compatibility mappings and version 1 project input policy.

- Unicode compatibility mappings do not require every phone parser to accept fullwidth input.
- The rule does not authorize general compatibility normalization of names or other identifiers.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.fullwidth](../../cases/phone.json) | `"０２０ ７９４６ ００１８"` | `{"kind":"equals","value":"+442079460018"}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 2 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [standard: Halfwidth and Fullwidth Forms: U+FF10-U+FF19](https://www.unicode.org/Public/18.0.0/charts/PDF/UFF00.pdf)
  Accessed 2026-12-10. Fullwidth decimal digits have compatibility mappings to ASCII digits.
- [official: Geographic area: London; Notes](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama)
  Accessed 2026-12-10. 020 7946 0000-0999 is a reserved drama range.
- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  Accessed 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.

[All rules](index.md) · [Understand the results](../results.md)
