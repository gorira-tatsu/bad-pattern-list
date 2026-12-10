# Preserve Italy's significant geographic zero

`phone.it-significant-zero` · policy

When representing the selected Italian geographic input internationally, retain its initial national significant zero after +39.

## Scope

- Countries/territories: IT.
- Operations: `e164`.
- Period or edition: AGCOM 8/15/CIR Article 7 and dated ITU structural references in the case.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- The deliberately short synthetic input is invalid as a subscriber number despite being representable.
- Successful normalization is not validation, assignment, or reachability.

## Evidence

- [official: Annex A to decision 8/15/CIR, Article 7(2)-(3)](https://www.agcom.it/sites/default/files/migration/attachment/Allegato%2020-2-2015.pdf)
  Accessed 2026-12-10. Geographic numbering includes its initial 0. The 11-digit maximum has a one-extra-digit private-switchboard exception, so the overlength fixture uses 13 national digits.
- [official: AGCOM communication 25 June 2012, numbering table, 02 Milano row, PDF page 3](https://www.itu.int/dms_pub/itu-t/oth/02/02/T020200006B0001PDFE.pdf)
  Accessed 2026-12-10. The Milan geographic row lists a six-digit minimum. The short synthetic fixture has only five national digits; no subscriber is represented.
- [official: Dialling Procedures, Italy row; TSB note 3 (15 December 2011 edition)](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-E.164C-2011-PDF-E.pdf)
  Accessed 2026-12-10. Historical reference for country code +39 and trunk conventions only; not used as a current allocation inventory.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  Accessed 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.it-leading-zero-representation](../../cases/phone-eu.json) | IT | e164 |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
