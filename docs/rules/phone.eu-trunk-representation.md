# Normalize selected European trunk prefixes

`phone.eu-trunk-representation` · policy

## Why this matters

An initial zero can be a dialing prefix rather than part of the significant number. But “remove the zero from European numbers” is also wrong: Italy provides a counterexample. The conversion must depend on the selected numbering plan, not a continent-wide string replacement.

## What to do

Use the declared country context and a country-aware formatter. These cases cover particular German, French, and Irish national inputs. Keep the Italian significant-zero case alongside them as a regression guard. Do not remove digits before the library sees the input, and do not equate a parseable normalized string with a valid or assigned subscriber number.

## Read the example

`phone.de-drama-first` converts `030 23125 000` under DE context to `+493023125000`. Only the national trunk 0 and accepted separators are removed. The trailing zeroes are significant and must remain. The source establishes this Berlin drama-range endpoint, not the validity of every number sharing its prefix.

## Contract

For the selected German, French, and Irish fixtures, remove national trunk 0 and emit the cited country code with national significant digits.

## Scope and limits

- Countries/territories: DE, FR, IE.
- Operations: `e164`.
- Rule revision: 1
- Period or edition: DE drama reference accessed 2026-12-10; FR plan version January 1, 2026; IE ComReg 2024 R4; ITU 2011 used for structural dialing conventions only.

- This is not a rule that every European initial zero must be removed.
- The selected endpoints are reserved fiction ranges; a different allocation needs its own evidence.
- Normalization alone does not establish validity or reachability.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.de-drama-first](../../cases/phone-eu.json) | `"030 23125 000"` | `{"kind":"equals","value":"+493023125000"}` |
| [phone.de-drama-last](../../cases/phone-eu.json) | `"030 23125 999"` | `{"kind":"equals","value":"+493023125999"}` |
| [phone.fr-drama-first](../../cases/phone-eu.json) | `"01 99 00 00 00"` | `{"kind":"equals","value":"+33199000000"}` |
| [phone.fr-drama-last](../../cases/phone-eu.json) | `"01 99 00 99 99"` | `{"kind":"equals","value":"+33199009999"}` |
| [phone.ie-mobile-drama-first](../../cases/phone-eu.json) | `"089 011 0000"` | `{"kind":"equals","value":"+353890110000"}` |
| [phone.ie-mobile-drama-last](../../cases/phone-eu.json) | `"089 011 0999"` | `{"kind":"equals","value":"+353890110999"}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 12 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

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

[All rules](index.md) · [Understand the results](../results.md)
