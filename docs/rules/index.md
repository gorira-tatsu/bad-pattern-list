[Browse by country](countries.md) · [Look up a rule ID](ids.md)

# Explore the rules

44 rules, explained with concrete examples, implementation advice and sources. Start with the domain you work with.

A passing case does not establish complete national coverage. Read each rule's scope before adopting its expectations.

## CSV string tables

- [Parse quoted CSV fields without splitting their contents](csv.quoted-fields.md)
- [Preserve CSV field values as strings](csv.preserve-field-text.md)
- [Treat a final CSV line break as a record terminator](csv.record-terminator.md)

## JSON integer precision

- [Preserve the exact value of a JSON integer](json.exact-integer-value.md)

## Decimal arithmetic

- [Add decimal values without binary conversion](decimal.exact-addition.md)
- [Select the tie-breaking rule explicitly](decimal.nearest-ties.md)
- [Truncate toward zero, not toward negative infinity](decimal.toward-zero.md)

## Corporate identifiers

- [LEI raw ROC allocation shape and check digits](identifier.lei-roc-checksum.md)
- [Japanese corporate-number length and check digit](identifier.jp-corporate-checksum.md) — JP

## Phone numbers

- [Normalize UK phone representations](phone.gb-e164-representation.md) — GB
- [Normalize US and Canadian phone representations](phone.nanp-e164-representation.md) — US, CA
- [Normalize selected European trunk prefixes](phone.eu-trunk-representation.md) — DE, FR, IE
- [Preserve Italy's significant geographic zero](phone.it-significant-zero.md) — IT
- [Apply an explicit national display policy](phone.national-display.md) — GB, US
- [Accept fullwidth digits by explicit policy](phone.fullwidth-digits.md) — GB
- [Validate a whole nonempty phone field](phone.full-field-validation.md)
- [Limit an E.164 geographic number to 15 digits](phone.e164-geographic-length.md)
- [Check the selected UK numbering shape](phone.gb-numbering-shape.md) — GB
- [Apply NANP length and NXX constraints](phone.nanp-structure.md) — US, CA
- [Apply the cited Chinese mobile-category lengths](phone.cn-mobile-length.md) — CN
- [Apply category-specific Hong Kong lengths](phone.hk-category-length.md) — HK
- [Apply the cited Taiwanese geographic lengths](phone.tw-geographic-length.md) — TW
- [Require subscriber digits after a German area code](phone.de-area-subscriber.md) — DE
- [Apply the selected French geographic length](phone.fr-selected-length.md) — FR
- [Apply the selected Irish mobile length](phone.ie-mobile-length.md) — IE
- [Apply Italian geographic length bounds with the switchboard exception](phone.it-geographic-length.md) — IT
- [Apply Spain's geographic number length](phone.es-geographic-length.md) — ES
- [Apply the Netherlands geographic number length](phone.nl-geographic-length.md) — NL

## Dates and time

- [Validate a strict Gregorian full-date](date.full-date-gregorian.md)
- [Add 24 elapsed hours](date.elapsed-day-duration.md)
- [Measure European local calendar days](date.eu-calendar-day.md) — DE, FR, IT, ES, NL, IE
- [Measure North American local calendar days](date.north-america-calendar-day.md) — US, CA
- [Measure historical and modern East Asian calendar days](date.east-asia-calendar-day.md) — CN, HK, TW, JP
- [Account for Lord Howe half-hour transitions](date.lord-howe-calendar-day.md) — AU
- [Measure a UTC calendar day](date.utc-calendar-day.md)
- [Preserve epoch milliseconds across 32-bit second boundaries](date.epoch-milliseconds.md)

## Names

- [Preserve the original string](name.preserve-original.md)
- [Measure nonempty without trimming](name.nonempty-code-units.md)

## Email addresses

- [ASCII SMTP mailbox profile](email.ascii-mailbox-syntax.md)
- [SMTP local-part octet boundary](email.smtp-local-length.md)
- [SMTP path octet boundary](email.smtp-path-length.md)
- [DNS label octet boundary in a mailbox domain](email.dns-label-length.md)
- [SMTP quoted local-parts and control characters](email.smtp-quoted-local.md)
- [SMTP domain label character placement](email.smtp-domain-label-syntax.md)

## Maintain a rule

Edit `rules/catalog.json` and its cases, update both explanation files in `docs/rule-notes/`, then run `node scripts/update-rules.mjs`. Generation fails when an explanation is missing. Do not silently change a rule's meaning to make a library pass.

[Shared rule catalog](../../rules/catalog.json)
