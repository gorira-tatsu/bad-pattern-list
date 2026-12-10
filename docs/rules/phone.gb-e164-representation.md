# Normalize UK phone representations

`phone.gb-e164-representation` · policy

## Why this matters

A national phone number cannot be converted internationally by simply attaching a country code. In the selected UK examples, the initial 0 is a national trunk prefix. Keeping it after +44 changes the representation. Conversely, removing arbitrary zeroes throughout the input damages the subscriber digits.

## What to do

Parse national input with an explicit GB context. Keep the value as a string, accept only the field punctuation your application promises, and ask the library for international formatting. Treat formatting and validation as separate operations. The input policy here allows spaces and hyphens; that does not make the same string a valid tel URI.

## Read the example

`phone.uk-national` supplies `020 7946 0018` and expects `+442079460018`. The trunk zero disappears, while every significant digit remains. This is an Ofcom drama-range example: producing the expected string demonstrates normalization, not that a subscriber owns the number or that a call will connect.

## Contract

Accept the declared field separators and produce +44 followed by national significant digits, excluding the national trunk prefix 0.

## Scope and limits

- Countries/territories: GB.
- Operations: `e164`.
- Rule revision: 1
- Period or edition: Selected UK fixtures; E.164 February 2026 and cited Ofcom plan/drama ranges; 2017 notification is structural background.

- Exact field acceptance is a project policy, not tel URI grammar.
- Formatting does not establish subscriber assignment, ownership, or reachability.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.uk-international](../../cases/phone.json) | `"+442079460018"` | `{"kind":"equals","value":"+442079460018"}` |
| [phone.uk-national](../../cases/phone.json) | `"020 7946 0018"` | `{"kind":"equals","value":"+442079460018"}` |
| [phone.uk-hyphens](../../cases/phone.json) | `"020-7946-0018"` | `{"kind":"equals","value":"+442079460018"}` |
| [phone.uk-mobile](../../cases/phone.json) | `"07700 900123"` | `{"kind":"equals","value":"+447700900123"}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 8 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: Telephone Service: United Kingdom +44, Communication of 10.I.2017](https://www.ituob.org/issues/1117-en/)
  Accessed 2026-12-10. Ofcom identifies UK country code 44 and ten-digit mobile national significant numbers.
- [official: Geographic area: London; Notes](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama)
  Accessed 2026-12-10. 020 7946 0000-0999 is a reserved drama range.
- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  Accessed 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.
- [official: B2.1-B2.2; Appendix A, London](https://www.ofcom.org.uk/siteassets/resources/documents/phones-telecoms-and-internet/information-for-industry/numbering/other/national-numbering-plan.pdf?v=401943#page=17)
  Accessed 2026-12-10. UK numbers normally have ten digits excluding national prefix 0; 020 identifies London.
- [standard: ITU-T E.164 (02/2026), 7.3.2](https://www.itu.int/rec/dologin_pub.asp?id=T-REC-E.164-202602-I!!PDF-E&lang=e&type=items)
  Accessed 2026-12-10. The national trunk prefix is excluded from the international number.
- [standard: 5.1.1 Separators; 3 Syntax](https://www.rfc-editor.org/rfc/rfc3966.html#section-5.1.1)
  Accessed 2026-12-10. In tel URIs, hyphens and parentheses are visual separators; spaces are forbidden.
- [official: Other telephone numbers: Mobile; Notes](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama)
  Accessed 2026-12-10. 07700 900000-900999 is a reserved drama range.

[All rules](index.md) · [Understand the results](../results.md)
