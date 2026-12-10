# Accept fullwidth digits by explicit policy

`phone.fullwidth-digits` · policy

Map the selected fullwidth decimal digits to ASCII and normalize the UK fixture according to its stated country context.

## Scope

- Countries/territories: GB.
- Operations: `e164`.
- Period or edition: Unicode 18.0 compatibility mappings and version 1 project input policy.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- Unicode compatibility mappings do not require every phone parser to accept fullwidth input.
- The rule does not authorize general compatibility normalization of names or other identifiers.

## Evidence

- [standard: Halfwidth and Fullwidth Forms: U+FF10-U+FF19](https://www.unicode.org/Public/18.0.0/charts/PDF/UFF00.pdf)
  Accessed 2026-12-10. Fullwidth decimal digits have compatibility mappings to ASCII digits.
- [official: Geographic area: London; Notes](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama)
  Accessed 2026-12-10. 020 7946 0000-0999 is a reserved drama range.
- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  Accessed 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.fullwidth](../../cases/phone.json) | GB | e164 |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
