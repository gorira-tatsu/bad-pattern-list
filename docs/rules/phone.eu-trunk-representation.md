# Normalize selected European trunk prefixes

`phone.eu-trunk-representation` · policy

For the selected German, French, and Irish fixtures, remove national trunk 0 and emit the cited country code with national significant digits.

## Scope

- Countries/territories: DE, FR, IE.
- Operations: `e164`.
- Period or edition: DE drama reference accessed 2026-12-10; FR plan version January 1, 2026; IE ComReg 2024 R4; ITU 2011 used for structural dialing conventions only.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- This is not a rule that every European initial zero must be removed.
- The selected endpoints are reserved fiction ranges; a different allocation needs its own evidence.
- Normalization alone does not establish validity or reachability.

## Evidence

- [official: Ortsnetzrufnummern, Berlin row](https://bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/DramaNumbers/artikel.html)
  Accessed 2026-12-10. Berlin drama range: (0)30 23125 000 through 999; permanently not assigned to subscribers.
- [official: Dialling Procedures, Germany row; TSB note 3 (15 December 2011 edition)](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-E.164C-2011-PDF-E.pdf)
  Accessed 2026-12-10. Historical reference for country code +49 and trunk conventions only; not used as a current allocation inventory.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  Accessed 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.
- [official: Annex 1, plan version 1 January 2026, Numéros pour œuvres audiovisuelles, printed pages 54-55/67; general number formats](https://www.arcep.fr/uploads/tx_gsavis/25-2215.pdf)
  Accessed 2026-12-10. The 01 99 00 root is reserved for audiovisual fiction. Metropolitan international notation uses +33 without the national prefix 0.
- [official: Appendix 10, Table 3, 089 row, page 65/91](https://www.comreg.ie/media/2024/04/ComReg-15136R4.pdf)
  Accessed 2026-12-10. 089 subscriber numbers have seven digits; 089 011 0000 through 089 011 0999 are reserved for drama. Eight-digit mailbox numbers are a separate category.
- [official: Dialling Procedures, Ireland row; TSB note 3 (15 December 2011 edition)](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-E.164C-2011-PDF-E.pdf)
  Accessed 2026-12-10. Historical reference for country code +353 and trunk conventions only; not used as a current allocation inventory.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.de-drama-first](../../cases/phone-eu.json) | DE | e164 |
| [phone.de-drama-last](../../cases/phone-eu.json) | DE | e164 |
| [phone.fr-drama-first](../../cases/phone-eu.json) | FR | e164 |
| [phone.fr-drama-last](../../cases/phone-eu.json) | FR | e164 |
| [phone.ie-mobile-drama-first](../../cases/phone-eu.json) | IE | e164 |
| [phone.ie-mobile-drama-last](../../cases/phone-eu.json) | IE | e164 |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
