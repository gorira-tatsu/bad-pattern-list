# Normalize US and Canadian phone representations

`phone.nanp-e164-representation` · policy

Produce +1 followed by ten national significant digits for the selected US and Canadian reserved-fiction examples.

## Scope

- Countries/territories: US, CA.
- Operations: `e164`.
- Period or edition: NANPA and CNA references accessed 2026-12-10.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- Calling code 1 is shared and does not uniquely identify the United States.
- The fixtures use documented reserved fiction numbers; acceptance does not establish reachability.
- Field punctuation acceptance is project policy.

## Evidence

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

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.ca-fiction-lower](../../cases/phone-asia-na.json) | CA | e164 |
| [phone.ca-fiction-upper](../../cases/phone-asia-na.json) | CA | e164 |
| [phone.us-parentheses](../../cases/phone.json) | US | e164 |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
