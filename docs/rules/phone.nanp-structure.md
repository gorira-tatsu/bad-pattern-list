# Apply NANP length and NXX constraints

`phone.nanp-structure` · official

For conventional US or Canadian numbers, require ten national digits and an initial digit 2-9 in both the area and exchange codes.

## Scope

- Countries/territories: US, CA.
- Operations: `validate`.
- Period or edition: NANPA/CNA structural references accessed 2026-12-10.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- Correct length and NXX form are necessary but not sufficient for assignment or reachability.
- Short codes and special dialing services are outside these fixtures.

## Evidence

- [official: What are CO Codes?](https://www.cnac.ca/about/faq.htm)
  Accessed 2026-12-10. Defines NXX-NXX-XXXX and uses Canadian area code 613 in its example. N is 2-9; X is 0-9.
- [official: About the North American Numbering Plan, final two paragraphs](https://www.nanpa.com/about)
  Accessed 2026-12-10. Shared +1; ten digits; NXX-NXX-XXXX with N=2-9 and X=0-9.
- [policy: Scope](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope)
  Accessed 2026-12-10. Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.ca-invalid-exchange](../../cases/phone-asia-na.json) | CA | validate |
| [phone.us-invalid-area-leading-one](../../cases/phone-asia-na.json) | US | validate |
| [phone.us-invalid-exchange-leading-one](../../cases/phone-asia-na.json) | US | validate |
| [phone.us-national-one-short](../../cases/phone-asia-na.json) | US | validate |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
