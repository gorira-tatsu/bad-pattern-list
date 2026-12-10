# Apply the selected French geographic length

`phone.fr-selected-length` · official

Reject the selected metropolitan 01 99 00 fixture when the national-format input is one digit short of ten digits.

## Scope

- Countries/territories: FR.
- Operations: `validate`.
- Period or edition: ARCEP adopted plan version January 1, 2026.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- This is not a rule for every French overseas or special-service number.
- Reserved audiovisual roots are not proof of subscriber assignment.

## Evidence

- [official: Annex 1, plan version 1 January 2026, Numéros pour œuvres audiovisuelles, printed pages 54-55/67; general number formats](https://www.arcep.fr/uploads/tx_gsavis/25-2215.pdf)
  Accessed 2026-12-10. The 01 99 00 root is reserved for audiovisual fiction. Metropolitan international notation uses +33 without the national prefix 0.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  Accessed 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.fr-truncated](../../cases/phone-eu.json) | FR | validate |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
