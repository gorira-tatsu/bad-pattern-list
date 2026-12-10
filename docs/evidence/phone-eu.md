# EU phone evidence

Six EU jurisdictions have 16 executable cases in [phone-eu.json](../../cases/phone-eu.json). Each case carries its own source section, retrieval date, and expected result. This is coverage of particular operations, not complete coverage of a country's numbering plan.

Sources were inspected on 2026-12-10. The French and Dutch PDFs were also downloaded and read with `pdftotext` because browser extraction was incomplete. No calls, subscriber lookups, or allocation queries were made.

## Operation contract

`validate` checks the declared national numbering shape. It does not verify an assigned subscriber, ownership, or reachability. Fiction ranges can be structurally valid.

`e164` normalizes a parseable value into the project's international textual representation. It does **not** promise that the result is a valid telephone number. Spaces are accepted by this plain-field policy. The Italian short-value pair deliberately tests the separation between normalization and validation. A result such as `+3902000` must not be treated as an assigned E.164 number merely because it is rendered in that notation.

Every normal-looking fixture uses an official drama range. Other inputs are deliberately structurally invalid, synthetic values. No arbitrary subscriber number is claimed to be reserved. Do not dial these fixtures.

## Rules and cases

| Country | Cases | Evidence and expected behavior |
| --- | --- | --- |
| DE | `de-drama-first`, `de-drama-last` | [Bundesnetzagentur, Ortsnetzrufnummern, Berlin row][de] identifies the endpoints of the reserved Berlin range. Normalize the national trunk prefix and preserve all endpoint digits. |
| DE | `de-area-only` | `030` contains the area code without a subscriber component. Reject it as a complete subscriber number. |
| FR | `fr-drama-first`, `fr-drama-last`, `fr-truncated` | [ARCEP decision 2025-2215, Annex 1][fr], plan effective 2026-01-01, “Numéros pour œuvres audiovisuelles,” printed pages 54-55/67, reserves root `01 99 00`. Normalize its first and last four-digit suffixes; reject a suffix shortened by one digit. Metropolitan international notation uses `+33` without the domestic trunk prefix. |
| IE | `ie-mobile-drama-first`, `ie-mobile-drama-last`, `ie-mobile-truncated` | [ComReg 15/136R4, Appendix 10, Table 3, 089 row, page 65/91][ie] gives the reserved mobile endpoints and a seven-digit subscriber component. Normalize both endpoints; reject a six-digit subscriber component. Mailbox numbers are a distinct eight-digit case and are not generalized away. |
| IT | `it-leading-zero-representation`, `it-too-short` | [AGCOM Article 7(3)][it] retains the geographic initial `0`. The [AGCOM communication to ITU, 2012, Milan `02` row, PDF page 3][it-table] gives a six-digit minimum. The intentionally short five-digit value normalizes with its zero intact but fails validation. |
| IT | `it-beyond-switchboard-limit` | [AGCOM Article 7(2)-(3)][it] sets an ordinary geographic maximum of 11 digits and allows one additional digit for specified private-switchboard use. Thirteen national digits exceed both limits. The test does not incorrectly reject every extended switchboard number. |
| ES | `es-geographic-one-short`, `es-geographic-one-long` | [Spain's national plan, Annex §§4.1-4.2, 5.1 and 6.1][es] specifies nine-digit ordinary geographic numbers without a national trunk prefix. The synthetic `91` inputs have eight and ten digits. Short codes and separately designated services are outside this assertion. |
| NL | `nl-geographic-one-short`, `nl-geographic-one-long` | [ACM Monitor Nummeruitgifte 2024, §4.1.1, printed page 8/19][nl] specifies ten digits for national geographic numbers. The synthetic `020` inputs have nine and eleven. M2M and other service lengths are not covered by this rule. |

Case IDs in the table have the `phone.` prefix in JSON. Select this collection with:

```sh
node dist/cli.js run --region DE,FR,IT,ES,NL,IE --domain phone
```

## Source versions and limits

- Bundesnetzagentur's current drama page establishes the German fixture reservations.
- The French source is the adopted 2025 decision and its 2026 plan, not the preceding consultation draft.
- The Irish source is the adopted April 2024 revision. The 2023 draft and superseded 2021 revision were not used for expectations.
- The Italian rules cite the 2015 base plan still linked by AGCOM, with the 2012 ITU communication used specifically for the Milan minimum and country code. They do not establish a current inventory of assigned numbers. The maximum test includes the private-switchboard exception.
- The Dutch source is the regulator's April 2025 report, specifically its geographic-number rule. The government consolidated-law site could not be retrieved and is not presented as inspected evidence.
- [ITU OB 994, Dialling Procedures][dial], the Germany, Ireland, and Italy rows and TSB note 3, supplies a dated reference for country codes and trunk conventions. It is not used as a current number-allocation inventory or a universal length table. The corresponding national sources define the selected fixture rules.

The two comparison packages share Google's libphonenumber lineage. Agreement between them does not independently establish the expected rule. Expected values come from the cited rule plus the declared normalization policy.

[de]: https://bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/DramaNumbers/artikel.html
[fr]: https://www.arcep.fr/uploads/tx_gsavis/25-2215.pdf
[ie]: https://www.comreg.ie/media/2024/04/ComReg-15136R4.pdf
[it]: https://www.agcom.it/sites/default/files/migration/attachment/Allegato%2020-2-2015.pdf
[it-table]: https://www.itu.int/dms_pub/itu-t/oth/02/02/T020200006B0001PDFE.pdf
[es]: https://www.boe.es/buscar/act.php?id=BOE-A-2004-21841
[nl]: https://www.acm.nl/system/files/documents/monitor-nummeruitgifte-2024.pdf
[dial]: https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-E.164C-2011-PDF-E.pdf
