# Rules by country and territory

These are rules with labeled local cases, not complete national validation profiles.

[Australia (AU)](#au) · [Canada (CA)](#ca) · [China (CN)](#cn) · [Germany (DE)](#de) · [Spain (ES)](#es) · [France (FR)](#fr) · [United Kingdom (GB)](#gb) · [Hong Kong (HK)](#hk) · [Ireland (IE)](#ie) · [Italy (IT)](#it) · [Japan (JP)](#jp) · [Netherlands (NL)](#nl) · [Taiwan (TW)](#tw) · [United States (US)](#us)

## AU

**Australia**

- [Account for Lord Howe half-hour transitions](date.lord-howe-calendar-day.md) — `date.lord-howe-calendar-day`

## CA

**Canada**

- [Measure North American local calendar days](date.north-america-calendar-day.md) — `date.north-america-calendar-day`
- [Normalize US and Canadian phone representations](phone.nanp-e164-representation.md) — `phone.nanp-e164-representation`
- [Apply NANP length and NXX constraints](phone.nanp-structure.md) — `phone.nanp-structure`

## CN

**China**

- [Measure historical and modern East Asian calendar days](date.east-asia-calendar-day.md) — `date.east-asia-calendar-day`
- [Apply the cited Chinese mobile-category lengths](phone.cn-mobile-length.md) — `phone.cn-mobile-length`

## DE

**Germany**

- [Measure European local calendar days](date.eu-calendar-day.md) — `date.eu-calendar-day`
- [Normalize selected European trunk prefixes](phone.eu-trunk-representation.md) — `phone.eu-trunk-representation`
- [Require subscriber digits after a German area code](phone.de-area-subscriber.md) — `phone.de-area-subscriber`

## ES

**Spain**

- [Measure European local calendar days](date.eu-calendar-day.md) — `date.eu-calendar-day`
- [Apply Spain's geographic number length](phone.es-geographic-length.md) — `phone.es-geographic-length`

## FR

**France**

- [Measure European local calendar days](date.eu-calendar-day.md) — `date.eu-calendar-day`
- [Normalize selected European trunk prefixes](phone.eu-trunk-representation.md) — `phone.eu-trunk-representation`
- [Apply the selected French geographic length](phone.fr-selected-length.md) — `phone.fr-selected-length`

## GB

**United Kingdom**

- [Normalize UK phone representations](phone.gb-e164-representation.md) — `phone.gb-e164-representation`
- [Apply an explicit national display policy](phone.national-display.md) — `phone.national-display`
- [Accept fullwidth digits by explicit policy](phone.fullwidth-digits.md) — `phone.fullwidth-digits`
- [Check the selected UK numbering shape](phone.gb-numbering-shape.md) — `phone.gb-numbering-shape`

## HK

**Hong Kong**

- [Measure historical and modern East Asian calendar days](date.east-asia-calendar-day.md) — `date.east-asia-calendar-day`
- [Apply category-specific Hong Kong lengths](phone.hk-category-length.md) — `phone.hk-category-length`

## IE

**Ireland**

- [Measure European local calendar days](date.eu-calendar-day.md) — `date.eu-calendar-day`
- [Normalize selected European trunk prefixes](phone.eu-trunk-representation.md) — `phone.eu-trunk-representation`
- [Apply the selected Irish mobile length](phone.ie-mobile-length.md) — `phone.ie-mobile-length`

## IT

**Italy**

- [Measure European local calendar days](date.eu-calendar-day.md) — `date.eu-calendar-day`
- [Preserve Italy's significant geographic zero](phone.it-significant-zero.md) — `phone.it-significant-zero`
- [Apply Italian geographic length bounds with the switchboard exception](phone.it-geographic-length.md) — `phone.it-geographic-length`

## JP

**Japan**

- [Measure historical and modern East Asian calendar days](date.east-asia-calendar-day.md) — `date.east-asia-calendar-day`
- [Japanese corporate-number length and check digit](identifier.jp-corporate-checksum.md) — `identifier.jp-corporate-checksum`

## NL

**Netherlands**

- [Measure European local calendar days](date.eu-calendar-day.md) — `date.eu-calendar-day`
- [Apply the Netherlands geographic number length](phone.nl-geographic-length.md) — `phone.nl-geographic-length`

## TW

**Taiwan**

- [Measure historical and modern East Asian calendar days](date.east-asia-calendar-day.md) — `date.east-asia-calendar-day`
- [Apply the cited Taiwanese geographic lengths](phone.tw-geographic-length.md) — `phone.tw-geographic-length`

## US

**United States**

- [Measure North American local calendar days](date.north-america-calendar-day.md) — `date.north-america-calendar-day`
- [Normalize US and Canadian phone representations](phone.nanp-e164-representation.md) — `phone.nanp-e164-representation`
- [Apply an explicit national display policy](phone.national-display.md) — `phone.national-display`
- [Apply NANP length and NXX constraints](phone.nanp-structure.md) — `phone.nanp-structure`

## General rules

- [Preserve the original string](name.preserve-original.md) — `name.preserve-original`
- [Measure nonempty without trimming](name.nonempty-code-units.md) — `name.nonempty-code-units`
- [Validate a strict Gregorian full-date](date.full-date-gregorian.md) — `date.full-date-gregorian`
- [Add 24 elapsed hours](date.elapsed-day-duration.md) — `date.elapsed-day-duration`
- [Measure a UTC calendar day](date.utc-calendar-day.md) — `date.utc-calendar-day`
- [Validate a whole nonempty phone field](phone.full-field-validation.md) — `phone.full-field-validation`
- [Limit an E.164 geographic number to 15 digits](phone.e164-geographic-length.md) — `phone.e164-geographic-length`
- [ASCII SMTP mailbox profile](email.ascii-mailbox-syntax.md) — `email.ascii-mailbox-syntax`
- [SMTP local-part octet boundary](email.smtp-local-length.md) — `email.smtp-local-length`
- [SMTP path octet boundary](email.smtp-path-length.md) — `email.smtp-path-length`
- [DNS label octet boundary in a mailbox domain](email.dns-label-length.md) — `email.dns-label-length`
- [Preserve epoch milliseconds across 32-bit second boundaries](date.epoch-milliseconds.md) — `date.epoch-milliseconds`
- [SMTP quoted local-parts and control characters](email.smtp-quoted-local.md) — `email.smtp-quoted-local`
- [SMTP domain label character placement](email.smtp-domain-label-syntax.md) — `email.smtp-domain-label-syntax`
- [Preserve the exact value of a JSON integer](json.exact-integer-value.md) — `json.exact-integer-value`
- [Add decimal values without binary conversion](decimal.exact-addition.md) — `decimal.exact-addition`
- [Select the tie-breaking rule explicitly](decimal.nearest-ties.md) — `decimal.nearest-ties`
- [Truncate toward zero, not toward negative infinity](decimal.toward-zero.md) — `decimal.toward-zero`
- [LEI raw ROC allocation shape and check digits](identifier.lei-roc-checksum.md) — `identifier.lei-roc-checksum`
- [Parse quoted CSV fields without splitting their contents](csv.quoted-fields.md) — `csv.quoted-fields`
- [Preserve CSV field values as strings](csv.preserve-field-text.md) — `csv.preserve-field-text`
- [Treat a final CSV line break as a record terminator](csv.record-terminator.md) — `csv.record-terminator`

CLI --region selects the named country only. Add --include-global to include general cases.
