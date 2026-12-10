# Apply NANP length and NXX constraints

`phone.nanp-structure` · official

## Why this matters

Ten digits alone do not make a conventional US or Canadian number valid. The NANP structure also restricts the first digit of the area code and exchange code to 2–9. A length-only regular expression accepts values that violate those component rules.

## What to do

Validate the country-specific components as well as the total length, using maintained numbering metadata rather than treating +1 as a US-only hint. Keep the area-code and exchange-code boundaries separate so a regression reveals which part was missed. This rule does not cover emergency short codes or every special dialing service.

## Read the example

`phone.ca-invalid-exchange` supplies `+16131550100` and expects false. After +1, area code 613 is followed by exchange 155; the exchange begins with a prohibited 1 even though ten national digits are present. False means structural rejection under this contract. Passing these checks would still not establish subscriber assignment, ownership, or reachability.

## Contract

For conventional US or Canadian numbers, require ten national digits and an initial digit 2-9 in both the area and exchange codes.

## Scope and limits

- Countries/territories: US, CA.
- Operations: `validate`.
- Rule revision: 1
- Period or edition: NANPA/CNA structural references accessed 2026-12-10.

- Correct length and NXX form are necessary but not sufficient for assignment or reachability.
- Short codes and special dialing services are outside these fixtures.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.ca-invalid-exchange](../../cases/phone-asia-na.json) | `"+16131550100"` | `{"kind":"equals","value":false}` |
| [phone.us-invalid-area-leading-one](../../cases/phone-asia-na.json) | `"+11025550100"` | `{"kind":"equals","value":false}` |
| [phone.us-invalid-exchange-leading-one](../../cases/phone-asia-na.json) | `"+12021550100"` | `{"kind":"equals","value":false}` |
| [phone.us-national-one-short](../../cases/phone-asia-na.json) | `"+1202555010"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 8 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

Inputs this contract rejects:

- [phone.ca-invalid-exchange](../../cases/phone-asia-na.json): `"+16131550100"` → `false`
- [phone.us-invalid-area-leading-one](../../cases/phone-asia-na.json): `"+11025550100"` → `false`
- [phone.us-invalid-exchange-leading-one](../../cases/phone-asia-na.json): `"+12021550100"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: What are CO Codes?](https://www.cnac.ca/about/faq.htm)
  Accessed 2026-12-10. Defines NXX-NXX-XXXX and uses Canadian area code 613 in its example. N is 2-9; X is 0-9.
- [official: About the North American Numbering Plan, final two paragraphs](https://www.nanpa.com/about)
  Accessed 2026-12-10. Shared +1; ten digits; NXX-NXX-XXXX with N=2-9 and X=0-9.
- [policy: Scope](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope)
  Accessed 2026-12-10. Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

[All rules](index.md) · [Understand the results](../results.md)
