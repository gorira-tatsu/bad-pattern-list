# Apply Italian geographic length bounds with the switchboard exception

`phone.it-geographic-length` · official

Reject the five-digit Milan synthetic input and the thirteen-digit geographic input that exceeds even the cited private-switchboard exception.

## Scope

- Countries/territories: IT.
- Operations: `validate`.
- Period or edition: Milan minimum from AGCOM June 25, 2012 notification; maximum and exception from AGCOM 8/15/CIR Article 7.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- The ordinary eleven-digit maximum has a one-extra-digit private-switchboard exception.
- The dated minimum table is not a current allocation inventory.

## Evidence

- [official: AGCOM communication 25 June 2012, numbering table, 02 Milano row, PDF page 3](https://www.itu.int/dms_pub/itu-t/oth/02/02/T020200006B0001PDFE.pdf)
  Accessed 2026-12-10. The Milan geographic row lists a six-digit minimum. The short synthetic fixture has only five national digits; no subscriber is represented.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  Accessed 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.
- [official: Annex A to decision 8/15/CIR, Article 7(2)-(3)](https://www.agcom.it/sites/default/files/migration/attachment/Allegato%2020-2-2015.pdf)
  Accessed 2026-12-10. Geographic numbering includes its initial 0. The 11-digit maximum has a one-extra-digit private-switchboard exception, so the overlength fixture uses 13 national digits.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.it-too-short](../../cases/phone-eu.json) | IT | validate |
| [phone.it-beyond-switchboard-limit](../../cases/phone-eu.json) | IT | validate |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
