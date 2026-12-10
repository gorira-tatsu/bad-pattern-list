# Apply the Netherlands geographic number length

`phone.nl-geographic-length` · official

Reject the selected Amsterdam national-format input when it has nine or eleven digits instead of ten including national prefix 0.

## Scope

- Countries/territories: NL.
- Operations: `validate`.
- Period or edition: ACM numbering report 2025, as cited in the fixtures.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- This does not establish a universal Dutch service-number length.
- Only the selected geographic invalid boundaries are tested.

## Evidence

- [official: Monitor Nummeruitgifte 2024, April 2025, section 4.1.1, printed page 8/19](https://www.acm.nl/system/files/documents/monitor-nummeruitgifte-2024.pdf)
  Accessed 2026-12-10. Geographic numbers have ten digits in national form including their area prefix. This is not a length rule for every Dutch service.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  Accessed 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.nl-geographic-one-short](../../cases/phone-eu.json) | NL | validate |
| [phone.nl-geographic-one-long](../../cases/phone-eu.json) | NL | validate |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
