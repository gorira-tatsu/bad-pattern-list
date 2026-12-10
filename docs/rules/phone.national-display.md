# Apply an explicit national display policy

`phone.national-display` · policy

Return the exact national display punctuation declared by the selected UK or US fixture.

## Scope

- Countries/territories: GB, US.
- Operations: `national`.
- Period or edition: Version 1 project display contract, adopted 2026-12-10.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- Exact spaces, parentheses, and hyphens are display choices rather than universal validity rules.
- No ownership or delivery check is performed.

## Evidence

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

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.uk-national-format](../../cases/phone.json) | GB | national |
| [phone.us-national-format](../../cases/phone.json) | US | national |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
