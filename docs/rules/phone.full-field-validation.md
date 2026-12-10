# Validate a whole nonempty phone field

`phone.full-field-validation` · policy

Reject an empty value and prose surrounding a recognizable phone number under the complete-field validation contract.

## Scope

- Countries/territories: geographically general.
- Operations: `validate`.
- Period or edition: Version 1 project field policy, adopted 2026-12-10.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- An extraction API may correctly return a number from prose under a different contract.
- Optional form fields are outside this operation.

## Evidence

- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  Accessed 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.
- [official: Geographic area: London; Notes](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama)
  Accessed 2026-12-10. 020 7946 0000-0999 is a reserved drama range.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.empty](../../cases/phone.json) | GB | validate |
| [phone.prose-extraction](../../cases/phone.json) | GB | validate |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
