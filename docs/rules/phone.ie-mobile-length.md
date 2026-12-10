# Apply the selected Irish mobile length

`phone.ie-mobile-length` · official

Reject the selected 089 subscriber input when it lacks one of the seven subscriber digits following the national mobile prefix.

## Scope

- Countries/territories: IE.
- Operations: `validate`.
- Period or edition: ComReg 15136R4, April 2024, Appendix 10 Table 3.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- Eight-digit mailbox numbers are a separate category.
- The rule does not describe every Irish service prefix.

## Evidence

- [official: Appendix 10, Table 3, 089 row, page 65/91](https://www.comreg.ie/media/2024/04/ComReg-15136R4.pdf)
  Accessed 2026-12-10. 089 subscriber numbers have seven digits; 089 011 0000 through 089 011 0999 are reserved for drama. Eight-digit mailbox numbers are a separate category.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  Accessed 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.ie-mobile-truncated](../../cases/phone-eu.json) | IE | validate |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
