# Countries, territories, and local rules

`countries` identifies the jurisdiction or location of a test example. It does not identify a person's nationality, define a universal name grammar, or claim that an example occurs only there. The metadata is separate from phone parsing `context.country` and date arithmetic `context.timeZone`.

Use `--region JP,US` to select examples tagged with either code. Add `--include-global` to include cases whose `countries` array is empty. An empty array means the case has no geographical restriction in this corpus. Codes use uppercase two-letter country or territory identifiers. The CLI validates their shape, not membership in a current geopolitical registry.

The [test inventory](../TESTS.md) lists the full current country and operation coverage. Additional sourced batches cover [EU phones](phone-eu.md), [North American and East Asian phones](phone-asia-na.md), and [regional date boundaries](date-regions.md).

## Initial fixture coverage

| Examples | Metadata | Evidence and scope |
| --- | --- | --- |
| UK phone fixtures, including malformed input | `GB` | [Phone evidence](phone.md): the chosen numbering context is the United Kingdom, including tests of rejection and project parsing policy. |
| US phone fixtures | `US` | [Phone evidence](phone.md): NANPA reserved fictional examples in US area code 202. |
| New York daylight-saving arithmetic | `US` | [Date evidence](date.md): the specified `America/New_York` rules and 2024 dates. |
| Lord Howe half-hour transition | `AU` | [Date evidence](date.md): `Australia/Lord_Howe`, not all Australian zones. |
| Tokyo calendar-day arithmetic | `JP` | [Date evidence](date.md): `Asia/Tokyo` at the specified dates. |
| Calendar syntax, UTC arithmetic, all name preservation examples | `[]` | [Date evidence](date.md) and [name evidence](name.md). A Japanese-script or Arabic-script string does not establish nationality or country of residence. |

Running without filters selects the entire corpus. A country-only selection intentionally excludes general cases unless `--include-global` is supplied. A country without fixtures is missing coverage, not proof that its values are safe.

## Sourced expansion queue

These are research-backed requirements for future executable cases, **not implemented adapters or passing tests**. Sources were checked on 2026-12-10. Pin the applicable date, source edition or dataset snapshot, operation, and expected result when promoting an item into `cases/`.

| Area | Candidate checks | Primary source and precise scope |
| --- | --- | --- |
| Names, general | Mononyms, multiple name parts, Unicode, separate display name and reading; do not require a family name without a business requirement. | [W3C, Personal names around the world](https://www.w3.org/International/questions/qa-personal-names), “Examples of differences” and form-design implications. This is internationalization guidance, not a legal registry of allowed names. |
| Addresses, JP | Preserve leading zeroes; distinguish postal lookup labels from official place names; test one postal code mapping to multiple areas and format-dependent record handling. | [Japan Post legacy data description](https://www.post.japanpost.jp/service/search/zipcode/download/readme.html), “Precautions,” “Postal-code assignment range,” and file format; [UTF-8 description](https://www.post.japanpost.jp/service/search/zipcode/download/utf-readme.html), corresponding sections. [Download index](https://www.post.japanpost.jp/service/search/zipcode/download/) dates the one-record-per-line UTF-8 addition to June 2023. Do not apply legacy split-row assumptions to the new format. |
| Addresses, HK | A missing postcode must not automatically invalidate an otherwise usable address. | [Hongkong Post, Correct Address](https://www.hongkongpost.hk/en/about_us/tips/correct_address/index.html), remark under local-mail address order: Hong Kong has no postcode system. Suggested form workarounds are not real assigned postcodes. |
| Addresses, IE | Retain historical examples with dates; test current Eircode-aware handling separately. | [Eircode business overview](https://www.eircode.ie/business/business-overview), introduction: Eircode launched in July 2015. “Ireland has no postcodes” is not a current rule. |
| Holidays, JP | Substitute holidays, holidays between two national holidays, exceptional dates, and unavailable future official data. | [Cabinet Office, National Holidays](https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html), 2026 table and explanations of Article 3(2)/(3): September 22, 2026 is a holiday under Article 3(3). The page specifies February publication of the following year's list. Company holidays remain a separate policy. |
| Era dates, JP | Boundary pair `2019-04-30` / `2019-05-01`; do not derive the era from the Gregorian year alone. | [Cabinet Office, Era Names](https://www.cao.go.jp/others/soumu/gengou/index.html), Cabinet Order No. 143 of 2019 and supplementary provision: Reiwa starts the day after April 30, 2019. |
| Invoice tax, JP | Group by invoice and tax rate before rounding; parameterize rounding mode. For three tax-exclusive JPY 105 lines at 10%, floor after aggregation gives JPY 31; flooring each line gives JPY 30. | [National Tax Agency, Rounding](https://www.keisan.nta.go.jp/r7yokuaru/shohizei/ippankazei/zeigakukeisan/hasukeisan.html), “Fractions in tax amounts stated on qualified invoices,” legal reference date April 1, 2025. This describes the invoice tax amount, not every tax calculation. |
| Email, provider-specific | Keep syntax, deliverability, account identity, and provider alias handling separate. | [Google, Dots do not matter in Gmail addresses](https://support.google.com/mail/answer/7436150?hl=en), exception for work/school/organization domains. Do not strip dots or plus-tags for arbitrary domains on the strength of Gmail behavior. |

Falsehoods articles are useful discovery indexes. Expected results require the underlying standard, authoritative dataset, or an explicit application policy. A preservation test cannot prove that a database accepts mononyms, that a postal address is deliverable, or that a holiday calculation follows local law; those require operations that exercise the actual behavior.
