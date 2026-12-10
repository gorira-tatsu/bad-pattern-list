# Check the selected UK numbering shape

`phone.gb-numbering-shape` · official

Accept the reserved London example's numbering shape and reject an input containing only the country and area codes.

## Scope

- Countries/territories: GB.
- Operations: `validate`.
- Period or edition: Ofcom plan with cited April 2025 changes and drama-number guidance accessed 2026-12-10.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- Reserved fiction numbers can satisfy the shape without being assigned subscribers.
- No universal minimum length is inferred for all countries or UK service categories.

## Evidence

- [official: B2.1-B2.2; Appendix A, London](https://www.ofcom.org.uk/siteassets/resources/documents/phones-telecoms-and-internet/information-for-industry/numbering/other/national-numbering-plan.pdf?v=401943#page=17)
  Accessed 2026-12-10. UK numbers normally have ten digits excluding national prefix 0; 020 identifies London.
- [official: Geographic area: London; Notes](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama)
  Accessed 2026-12-10. 020 7946 0000-0999 is a reserved drama range.
- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  Accessed 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.uk-valid-pattern](../../cases/phone.json) | GB | validate |
| [phone.too-short](../../cases/phone.json) | GB | validate |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
