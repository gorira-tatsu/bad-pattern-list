# Apply an explicit national display policy

`phone.national-display` · policy

## Why this matters

A phone number does not have one universally required visual layout. Spaces, parentheses, and hyphens make a display familiar to readers, but changing that punctuation does not itself establish a different subscriber number. Treating display output as the only stored identity makes harmless formatter updates harder to manage.

## What to do

Choose the display contract explicitly and test it independently from international representation and validation. Keep any normalized value separate from user-facing formatting. An exact-string failure here means the library no longer matches this project’s chosen display, not necessarily that the library violates a numbering standard. Review such changes before replacing snapshots.

## Read the example

`phone.us-national-format` formats `+12025550100` as `(202) 555-0100`. The parentheses, space, and hyphen are intentional expected output. `phone.uk-national-format` instead expects UK spacing. Both fixtures use reserved fiction numbers, so matching the layout supplies no evidence of ownership or successful delivery.

## Contract

Return the exact national display punctuation declared by the selected UK or US fixture.

## Scope and limits

- Countries/territories: GB, US.
- Operations: `national`.
- Rule revision: 1
- Period or edition: Version 1 project display contract, adopted 2026-12-10.

- Exact spaces, parentheses, and hyphens are display choices rather than universal validity rules.
- No ownership or delivery check is performed.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.uk-national-format](../../cases/phone.json) | `"+442079460018"` | `{"kind":"equals","value":"020 7946 0018"}` |
| [phone.us-national-format](../../cases/phone.json) | `"+12025550100"` | `{"kind":"equals","value":"(202) 555-0100"}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 4 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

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
- [official: About the North American Numbering Plan](https://nanpa.com/about)
  Accessed 2026-12-10. Country code 1 precedes ten-digit NANP numbers.
- [official: 555 Line Numbers: fictitious non-working numbers](https://www.nanpa.com/numbering/555-line-numbers)
  Accessed 2026-12-10. 555-0100 through 555-0199 are reserved fictional numbers.

[All rules](index.md) · [Understand the results](../results.md)
