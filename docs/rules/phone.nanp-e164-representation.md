# Normalize US and Canadian phone representations

`phone.nanp-e164-representation` · policy

## Why this matters

The +1 calling code does not mean that a number belongs to the United States. Canada also participates in the North American Numbering Plan. Hard-coding US as the country for every +1 value can therefore attach incorrect country metadata even when the formatted number looks right.

## What to do

Preserve the supplied country context for national input and let the numbering library interpret the shared calling code. Separate accepted entry punctuation from the stored international representation. Do not use a normalization result to infer nationality, a unique owner, or reachability. Keep Canadian and US examples in the test collection so a change cannot silently narrow coverage.

## Read the example

`phone.ca-fiction-lower` takes `(613) 555-0100` with CA context and expects `+16135550100`. Parentheses, spaces, and the hyphen disappear; the ten national digits follow +1. The Canadian fixture uses the lower endpoint of a documented fiction range, so no subscriber claim follows from this output.

## Contract

Produce +1 followed by ten national significant digits for the selected US and Canadian reserved-fiction examples.

## Scope and limits

- Countries/territories: US, CA.
- Operations: `e164`.
- Rule revision: 1
- Period or edition: NANPA and CNA references accessed 2026-12-10.

- Calling code 1 is shared and does not uniquely identify the United States.
- The fixtures use documented reserved fiction numbers; acceptance does not establish reachability.
- Field punctuation acceptance is project policy.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.ca-fiction-lower](../../cases/phone-asia-na.json) | `"(613) 555-0100"` | `{"kind":"equals","value":"+16135550100"}` |
| [phone.ca-fiction-upper](../../cases/phone-asia-na.json) | `"+16135550199"` | `{"kind":"equals","value":"+16135550199"}` |
| [phone.us-parentheses](../../cases/phone.json) | `"(202) 555-0100"` | `{"kind":"equals","value":"+12025550100"}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 6 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: About the North American Numbering Plan, final two paragraphs](https://www.nanpa.com/about)
  Accessed 2026-12-10. Shared +1; ten digits; NXX-NXX-XXXX with N=2-9 and X=0-9.
- [official: What are CO Codes?](https://www.cnac.ca/about/faq.htm)
  Accessed 2026-12-10. Defines NXX-NXX-XXXX and uses Canadian area code 613 in its example. N is 2-9; X is 0-9.
- [official: 555 Line Numbers Status](https://www.cnac.ca/other_codes/555/555_line_numbers.htm)
  Accessed 2026-12-10. 555-0100 through 555-0199 remain set aside for television and movie use in Canada.
- [policy: Scope](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope)
  Accessed 2026-12-10. Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.
- [official: About the North American Numbering Plan](https://nanpa.com/about)
  Accessed 2026-12-10. Country code 1 precedes ten-digit NANP numbers.
- [official: 555 Line Numbers: fictitious non-working numbers](https://www.nanpa.com/numbering/555-line-numbers)
  Accessed 2026-12-10. 555-0100 through 555-0199 are reserved fictional numbers.
- [standard: 5.1.1 Separators; 3 Syntax](https://www.rfc-editor.org/rfc/rfc3966.html#section-5.1.1)
  Accessed 2026-12-10. In tel URIs, hyphens and parentheses are visual separators; spaces are forbidden.
- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  Accessed 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.

[All rules](index.md) · [Understand the results](../results.md)
