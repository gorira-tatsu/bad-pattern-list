# Limit an E.164 geographic number to 15 digits

`phone.e164-geographic-length` · standard

Reject the selected geographic international number when its country code and national significant number exceed the E.164 15-digit maximum.

## Scope

- Countries/territories: geographically general.
- Operations: `validate`.
- Period or edition: ITU-T E.164 February 2026, Annex A section A.3.1.1.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- This case concerns the cited geographic E.164 category.
- A length within the maximum does not establish a valid national number.

## Evidence

- [standard: ITU-T E.164 (02/2026), A.3.1.1](https://www.itu.int/rec/dologin_pub.asp?id=T-REC-E.164-202602-I!!PDF-E&lang=e&type=items)
  Accessed 2026-12-10. Geographic-area international numbers have at most 15 digits.
- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  Accessed 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.overlong-international](../../cases/phone.json) | GB | validate |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
