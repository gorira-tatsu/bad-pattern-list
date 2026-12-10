# Require subscriber digits after a German area code

`phone.de-area-subscriber` · official

Reject the selected Berlin input containing only its national prefix and area code.

## Scope

- Countries/territories: DE.
- Operations: `validate`.
- Period or edition: Bundesnetzagentur numbering references accessed 2026-12-10, as identified in the fixture.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- This does not impose one fixed length on all German geographic numbers.
- The case does not test every German service category.

## Evidence

- [official: Ortsnetzrufnummern, Berlin row](https://bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/DramaNumbers/artikel.html)
  Accessed 2026-12-10. Berlin drama range: (0)30 23125 000 through 999; permanently not assigned to subscribers.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  Accessed 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.de-area-only](../../cases/phone-eu.json) | DE | validate |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
