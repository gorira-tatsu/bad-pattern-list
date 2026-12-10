# Apply Spain's geographic number length

`phone.es-geographic-length` · official

Reject the selected geographic national number when it contains eight or ten digits instead of nine.

## Scope

- Countries/territories: ES.
- Operations: `validate`.
- Period or edition: BOE national numbering-plan annex cited in the fixtures, accessed 2026-12-10.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- The rule is not a universal length constraint for short codes or every service category.
- Only invalid boundaries are tested.

## Evidence

- [official: Annex, Plan nacional de numeración telefónica, sections 4.1-4.2, 5.1 and 6.1](https://www.boe.es/buscar/act.php?id=BOE-A-2004-21841)
  Accessed 2026-12-10. Ordinary geographic numbers use nine national digits. Short codes and separately designated services have exceptions; these fixtures use the geographic 91 prefix.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  Accessed 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.es-geographic-one-short](../../cases/phone-eu.json) | ES | validate |
| [phone.es-geographic-one-long](../../cases/phone-eu.json) | ES | validate |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
