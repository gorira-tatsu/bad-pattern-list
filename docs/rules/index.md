# Rule catalog

33 reusable rules link 156 executable cases to explicit contracts, scope, evidence, and exceptions.

A rule states what to check. A case gives concrete input and an expected result. A report records what each implementation returned. These are separate records; updating observed results must not silently change expectations.

The kind distinguishes a standard, official reference, guidance, or project policy. An official timezone dataset is maintained reference data, not legislation. Exact field acceptance and display choices remain project policies even when a standard supplies part of the background.

Run `node dist/cli.js lint --strict` to check bundled references and metadata. The linter does not establish that a source is accurate, current, legally applicable, or sufficient for every possible input. Period and exception text require review.

| Rule | Kind | Countries/territories | Operations | Cases |
| --- | --- | --- | --- | ---: |
| [Preserve the original string](name.preserve-original.md) | policy | general | preserve | 23 |
| [Measure nonempty without trimming](name.nonempty-code-units.md) | policy | general | nonempty | 3 |
| [Validate a strict Gregorian full-date](date.full-date-gregorian.md) | policy | general | validate-date | 22 |
| [Add 24 elapsed hours](date.elapsed-day-duration.md) | official | general | elapsed-day-hours | 3 |
| [Measure European local calendar days](date.eu-calendar-day.md) | official | DE, FR, IT, ES, NL, IE | calendar-day-hours | 13 |
| [Measure North American local calendar days](date.north-america-calendar-day.md) | official | US, CA | calendar-day-hours | 8 |
| [Measure historical and modern East Asian calendar days](date.east-asia-calendar-day.md) | official | CN, HK, TW, JP | calendar-day-hours | 10 |
| [Account for Lord Howe half-hour transitions](date.lord-howe-calendar-day.md) | official | AU | calendar-day-hours | 1 |
| [Measure a UTC calendar day](date.utc-calendar-day.md) | standard | general | calendar-day-hours | 1 |
| [Normalize UK phone representations](phone.gb-e164-representation.md) | policy | GB | e164 | 4 |
| [Normalize US and Canadian phone representations](phone.nanp-e164-representation.md) | policy | US, CA | e164 | 3 |
| [Normalize selected European trunk prefixes](phone.eu-trunk-representation.md) | policy | DE, FR, IE | e164 | 6 |
| [Preserve Italy's significant geographic zero](phone.it-significant-zero.md) | policy | IT | e164 | 1 |
| [Apply an explicit national display policy](phone.national-display.md) | policy | GB, US | national | 2 |
| [Accept fullwidth digits by explicit policy](phone.fullwidth-digits.md) | policy | GB | e164 | 1 |
| [Validate a whole nonempty phone field](phone.full-field-validation.md) | policy | general | validate | 2 |
| [Limit an E.164 geographic number to 15 digits](phone.e164-geographic-length.md) | standard | general | validate | 1 |
| [Check the selected UK numbering shape](phone.gb-numbering-shape.md) | official | GB | validate | 2 |
| [Apply NANP length and NXX constraints](phone.nanp-structure.md) | official | US, CA | validate | 4 |
| [Apply the cited Chinese mobile-category lengths](phone.cn-mobile-length.md) | official | CN | validate | 3 |
| [Apply category-specific Hong Kong lengths](phone.hk-category-length.md) | official | HK | validate | 3 |
| [Apply the cited Taiwanese geographic lengths](phone.tw-geographic-length.md) | official | TW | validate | 3 |
| [Require subscriber digits after a German area code](phone.de-area-subscriber.md) | official | DE | validate | 1 |
| [Apply the selected French geographic length](phone.fr-selected-length.md) | official | FR | validate | 1 |
| [Apply the selected Irish mobile length](phone.ie-mobile-length.md) | official | IE | validate | 1 |
| [Apply Italian geographic length bounds with the switchboard exception](phone.it-geographic-length.md) | official | IT | validate | 2 |
| [Apply Spain's geographic number length](phone.es-geographic-length.md) | official | ES | validate | 2 |
| [Apply the Netherlands geographic number length](phone.nl-geographic-length.md) | official | NL | validate | 2 |
| [ASCII SMTP mailbox profile](email.ascii-mailbox-syntax.md) | policy | general | validate-email | 12 |
| [SMTP local-part octet boundary](email.smtp-local-length.md) | standard | general | validate-email | 2 |
| [SMTP path octet boundary](email.smtp-path-length.md) | standard | general | validate-email | 2 |
| [DNS label octet boundary in a mailbox domain](email.dns-label-length.md) | standard | general | validate-email | 2 |
| [Preserve epoch milliseconds across 32-bit second boundaries](date.epoch-milliseconds.md) | standard | general | epoch-milliseconds | 10 |

## Maintain a rule

1. Edit `rules/catalog.json` with a stable rule ID, assertion, scope, exceptions, and precise sources.
2. Link cases through `ruleId`. Keep their concrete expectations and evidence explicit.
3. Run the linter and relevant comparisons. Review behavioral changes before updating the regression baseline.
4. Regenerate these pages with `node scripts/update-rules.mjs`.

Existing rule IDs remain stable when wording is clarified. Use a new ID when the contract changes enough that old and new results should not be treated as the same rule.

[Machine-readable catalog](../../rules/catalog.json) · [Test inventory](../TESTS.md)
