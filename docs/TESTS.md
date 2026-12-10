# Test inventory

168 executable cases across 14 country/territory labels, plus geographically general cases. This is coverage of the listed operations and examples, not complete validation of any country.

Every asserted case carries source URLs, specific sections, access dates, and an explanation. Source completeness here means evidence for that case, not evidence for every local rule. A shared numbering system or time zone does not establish independent implementation evidence.

| Country / territory | Code | Phone | Date | Name | Email |
| --- | --- | ---: | ---: | ---: | ---: |
| Australia | AU | 0 | 1 | 0 | 0 |
| Canada | CA | 3 | 6 | 0 | 0 |
| China | CN | 3 | 3 | 0 | 0 |
| Germany | DE | 3 | 3 | 0 | 0 |
| Spain | ES | 2 | 3 | 0 | 0 |
| France | FR | 3 | 2 | 0 | 0 |
| United Kingdom | GB | 11 | 0 | 0 | 0 |
| Hong Kong | HK | 3 | 3 | 0 | 0 |
| Ireland | IE | 3 | 2 | 0 | 0 |
| Italy | IT | 3 | 2 | 0 | 0 |
| Japan | JP | 0 | 1 | 0 | 0 |
| Netherlands | NL | 2 | 2 | 0 | 0 |
| Taiwan | TW | 3 | 3 | 0 | 0 |
| United States | US | 5 | 4 | 0 | 0 |
| Geographically general | none | 0 | 33 | 26 | 30 |

Names remain general unless their policy is explicitly country-specific. A script never determines nationality. Negative phone length cases do not establish valid-range coverage. Date tests identify particular zones and dates, not all zones in the country.

## What the operations test

- Phone: full-field pattern validation, E.164 normalization, and declared national display. No ownership, deliverability, or live subscriber check.
- Date: strict full-date parsing and calendar-day versus elapsed-hour arithmetic. Historical timezone data is cited explicitly.
- Email: selected ASCII SMTP mailbox syntax and octet limits. No DNS, delivery, or identity proof.
- Name: exact string preservation and a declared nonempty policy. No universal name-validity claim.

[Regional phone evidence: EU](evidence/phone-eu.md) · [North America and East Asia](evidence/phone-asia-na.md) · [Regional dates](evidence/date-regions.md) · [Boundary contracts](evidence/boundaries.md)

## Executable cases

Previews below may be shortened. Open the case file for exact inputs, expectations, provenance, and every source section.

| Case / data file | Rule | Countries | Operation | Input preview | Expected | Primary reference |
| --- | --- | --- | --- | --- | --- | --- |
| [date.boundary-day-zero](../cases/date-boundaries.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2024-01-00" | false | [standard](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) |
| [date.boundary-day-one](../cases/date-boundaries.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2024-01-01" | true | [standard](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) |
| [date.boundary-day-31](../cases/date-boundaries.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2024-01-31" | true | [standard](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) |
| [date.boundary-day-32](../cases/date-boundaries.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2024-01-32" | false | [standard](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) |
| [date.boundary-month-zero](../cases/date-boundaries.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2024-00-01" | false | [standard](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) |
| [date.boundary-month-12](../cases/date-boundaries.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2024-12-01" | true | [standard](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) |
| [date.boundary-feb-28](../cases/date-boundaries.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2023-02-28" | true | [standard](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) |
| [date.boundary-feb-30](../cases/date-boundaries.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2024-02-30" | false | [standard](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) |
| [date.boundary-year-0000](../cases/date-boundaries.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "0000-02-29" | true | [standard](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) |
| [date.boundary-year-9999](../cases/date-boundaries.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "9999-12-31" | true | [standard](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) |
| [date.boundary-year-five-digits](../cases/date-boundaries.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "10000-01-01" | false | [standard](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) |
| [date.boundary-year-negative](../cases/date-boundaries.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "-0001-01-01" | false | [standard](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) |
| [date.boundary-missing-zero](../cases/date-boundaries.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2024-1-01" | false | [standard](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) |
| [date.boundary-trailing-space](../cases/date-boundaries.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2024-01-01 " | false | [standard](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) |
| [date.boundary-timestamp-in-date](../cases/date-boundaries.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2024-01-01T00:00:00Z" | false | [standard](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) |
| [date.epoch-epoch-zero](../cases/date-epoch.json) | [date.epoch-milliseconds](rules/date.epoch-milliseconds.md) | general | epoch-milliseconds | "1970-01-01T00:00:00Z" | 0 | [standard](https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range) |
| [date.epoch-2038-before](../cases/date-epoch.json) | [date.epoch-milliseconds](rules/date.epoch-milliseconds.md) | general | epoch-milliseconds | "2038-01-19T03:14:06Z" | 2147483646000 | [standard](https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range) |
| [date.epoch-2038-at](../cases/date-epoch.json) | [date.epoch-milliseconds](rules/date.epoch-milliseconds.md) | general | epoch-milliseconds | "2038-01-19T03:14:07Z" | 2147483647000 | [standard](https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range) |
| [date.epoch-2038-after](../cases/date-epoch.json) | [date.epoch-milliseconds](rules/date.epoch-milliseconds.md) | general | epoch-milliseconds | "2038-01-19T03:14:08Z" | 2147483648000 | [standard](https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range) |
| [date.epoch-1901-before](../cases/date-epoch.json) | [date.epoch-milliseconds](rules/date.epoch-milliseconds.md) | general | epoch-milliseconds | "1901-12-13T20:45:51Z" | -2147483649000 | [standard](https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range) |
| [date.epoch-1901-at](../cases/date-epoch.json) | [date.epoch-milliseconds](rules/date.epoch-milliseconds.md) | general | epoch-milliseconds | "1901-12-13T20:45:52Z" | -2147483648000 | [standard](https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range) |
| [date.epoch-1901-after](../cases/date-epoch.json) | [date.epoch-milliseconds](rules/date.epoch-milliseconds.md) | general | epoch-milliseconds | "1901-12-13T20:45:53Z" | -2147483647000 | [standard](https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range) |
| [date.epoch-2106-before](../cases/date-epoch.json) | [date.epoch-milliseconds](rules/date.epoch-milliseconds.md) | general | epoch-milliseconds | "2106-02-07T06:28:14Z" | 4294967294000 | [standard](https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range) |
| [date.epoch-2106-at](../cases/date-epoch.json) | [date.epoch-milliseconds](rules/date.epoch-milliseconds.md) | general | epoch-milliseconds | "2106-02-07T06:28:15Z" | 4294967295000 | [standard](https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range) |
| [date.epoch-2106-after](../cases/date-epoch.json) | [date.epoch-milliseconds](rules/date.epoch-milliseconds.md) | general | epoch-milliseconds | "2106-02-07T06:28:16Z" | 4294967296000 | [standard](https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range) |
| [date.de-spring](../cases/date-regions.json) | [date.eu-calendar-day](rules/date.eu-calendar-day.md) | DE | calendar-day-hours | "2024-03-30T12:00:00" | 23 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.de-autumn](../cases/date-regions.json) | [date.eu-calendar-day](rules/date.eu-calendar-day.md) | DE | calendar-day-hours | "2024-10-26T12:00:00" | 25 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.de-spring-elapsed](../cases/date-regions.json) | [date.elapsed-day-duration](rules/date.elapsed-day-duration.md) | DE | elapsed-day-hours | "2024-03-30T12:00:00" | 24 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.fr-spring](../cases/date-regions.json) | [date.eu-calendar-day](rules/date.eu-calendar-day.md) | FR | calendar-day-hours | "2024-03-30T12:00:00" | 23 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.fr-autumn](../cases/date-regions.json) | [date.eu-calendar-day](rules/date.eu-calendar-day.md) | FR | calendar-day-hours | "2024-10-26T12:00:00" | 25 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.it-spring](../cases/date-regions.json) | [date.eu-calendar-day](rules/date.eu-calendar-day.md) | IT | calendar-day-hours | "2024-03-30T12:00:00" | 23 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.it-autumn](../cases/date-regions.json) | [date.eu-calendar-day](rules/date.eu-calendar-day.md) | IT | calendar-day-hours | "2024-10-26T12:00:00" | 25 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.es-spring](../cases/date-regions.json) | [date.eu-calendar-day](rules/date.eu-calendar-day.md) | ES | calendar-day-hours | "2024-03-30T12:00:00" | 23 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.es-autumn](../cases/date-regions.json) | [date.eu-calendar-day](rules/date.eu-calendar-day.md) | ES | calendar-day-hours | "2024-10-26T12:00:00" | 25 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.nl-spring](../cases/date-regions.json) | [date.eu-calendar-day](rules/date.eu-calendar-day.md) | NL | calendar-day-hours | "2024-03-30T12:00:00" | 23 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.nl-autumn](../cases/date-regions.json) | [date.eu-calendar-day](rules/date.eu-calendar-day.md) | NL | calendar-day-hours | "2024-10-26T12:00:00" | 25 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.ie-spring](../cases/date-regions.json) | [date.eu-calendar-day](rules/date.eu-calendar-day.md) | IE | calendar-day-hours | "2024-03-30T12:00:00" | 23 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.ie-autumn](../cases/date-regions.json) | [date.eu-calendar-day](rules/date.eu-calendar-day.md) | IE | calendar-day-hours | "2024-10-26T12:00:00" | 25 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.es-canary-spring](../cases/date-regions.json) | [date.eu-calendar-day](rules/date.eu-calendar-day.md) | ES | calendar-day-hours | "2024-03-30T12:00:00" | 23 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.ca-toronto-spring](../cases/date-regions.json) | [date.north-america-calendar-day](rules/date.north-america-calendar-day.md) | CA | calendar-day-hours | "2024-03-09T12:00:00" | 23 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.ca-toronto-autumn](../cases/date-regions.json) | [date.north-america-calendar-day](rules/date.north-america-calendar-day.md) | CA | calendar-day-hours | "2024-11-02T12:00:00" | 25 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.ca-toronto-spring-elapsed](../cases/date-regions.json) | [date.elapsed-day-duration](rules/date.elapsed-day-duration.md) | CA | elapsed-day-hours | "2024-03-09T12:00:00" | 24 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.ca-st-johns-spring](../cases/date-regions.json) | [date.north-america-calendar-day](rules/date.north-america-calendar-day.md) | CA | calendar-day-hours | "2024-03-09T12:00:00" | 23 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.ca-st-johns-autumn](../cases/date-regions.json) | [date.north-america-calendar-day](rules/date.north-america-calendar-day.md) | CA | calendar-day-hours | "2024-11-02T12:00:00" | 25 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.ca-regina-no-dst](../cases/date-regions.json) | [date.north-america-calendar-day](rules/date.north-america-calendar-day.md) | CA | calendar-day-hours | "2024-03-09T12:00:00" | 24 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.us-phoenix-no-dst](../cases/date-regions.json) | [date.north-america-calendar-day](rules/date.north-america-calendar-day.md) | US | calendar-day-hours | "2024-03-09T12:00:00" | 24 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.cn-historical-spring](../cases/date-regions.json) | [date.east-asia-calendar-day](rules/date.east-asia-calendar-day.md) | CN | calendar-day-hours | "1987-04-11T12:00:00" | 23 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.cn-historical-autumn](../cases/date-regions.json) | [date.east-asia-calendar-day](rules/date.east-asia-calendar-day.md) | CN | calendar-day-hours | "1987-09-12T12:00:00" | 25 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.cn-year-boundary](../cases/date-regions.json) | [date.east-asia-calendar-day](rules/date.east-asia-calendar-day.md) | CN | calendar-day-hours | "2024-12-31T12:00:00" | 24 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.hk-historical-spring](../cases/date-regions.json) | [date.east-asia-calendar-day](rules/date.east-asia-calendar-day.md) | HK | calendar-day-hours | "1979-05-12T12:00:00" | 23 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.hk-historical-autumn](../cases/date-regions.json) | [date.east-asia-calendar-day](rules/date.east-asia-calendar-day.md) | HK | calendar-day-hours | "1979-10-20T12:00:00" | 25 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.hk-year-boundary](../cases/date-regions.json) | [date.east-asia-calendar-day](rules/date.east-asia-calendar-day.md) | HK | calendar-day-hours | "2024-12-31T12:00:00" | 24 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.tw-historical-spring](../cases/date-regions.json) | [date.east-asia-calendar-day](rules/date.east-asia-calendar-day.md) | TW | calendar-day-hours | "1979-06-30T12:00:00" | 23 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.tw-historical-autumn](../cases/date-regions.json) | [date.east-asia-calendar-day](rules/date.east-asia-calendar-day.md) | TW | calendar-day-hours | "1979-09-30T12:00:00" | 25 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.tw-year-boundary](../cases/date-regions.json) | [date.east-asia-calendar-day](rules/date.east-asia-calendar-day.md) | TW | calendar-day-hours | "2024-12-31T12:00:00" | 24 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.leap-2024](../cases/date.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2024-02-29" | true | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.not-leap-2023](../cases/date.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2023-02-29" | false | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.century-1900](../cases/date.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "1900-02-29" | false | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.century-2000](../cases/date.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2000-02-29" | true | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.april-31](../cases/date.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2024-04-31" | false | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.month-13](../cases/date.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "2024-13-01" | false | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.ambiguous-slashes](../cases/date.json) | [date.full-date-gregorian](rules/date.full-date-gregorian.md) | general | validate-date | "03/04/2024" | false | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.spring-day](../cases/date.json) | [date.north-america-calendar-day](rules/date.north-america-calendar-day.md) | US | calendar-day-hours | "2024-03-09T12:00:00" | 23 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.autumn-day](../cases/date.json) | [date.north-america-calendar-day](rules/date.north-america-calendar-day.md) | US | calendar-day-hours | "2024-11-02T12:00:00" | 25 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.spring-elapsed](../cases/date.json) | [date.elapsed-day-duration](rules/date.elapsed-day-duration.md) | US | elapsed-day-hours | "2024-03-09T12:00:00" | 24 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.tokyo-day](../cases/date.json) | [date.east-asia-calendar-day](rules/date.east-asia-calendar-day.md) | JP | calendar-day-hours | "2024-03-09T12:00:00" | 24 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.half-hour-dst](../cases/date.json) | [date.lord-howe-calendar-day](rules/date.lord-howe-calendar-day.md) | AU | calendar-day-hours | "2024-10-05T12:00:00" | 23.5 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [date.utc-day](../cases/date.json) | [date.utc-calendar-day](rules/date.utc-calendar-day.md) | general | calendar-day-hours | "2024-12-31T12:00:00" | 24 | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy) |
| [email.quoted-escaped-quote](../cases/email-syntax-boundaries.json) | [email.smtp-quoted-local](rules/email.smtp-quoted-local.md) | general | validate-email | "\"a\\\"b\"@example.com" | true | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.quoted-escaped-backslash](../cases/email-syntax-boundaries.json) | [email.smtp-quoted-local](rules/email.smtp-quoted-local.md) | general | validate-email | "\"a\\\\b\"@example.com" | true | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.quoted-escaped-space](../cases/email-syntax-boundaries.json) | [email.smtp-quoted-local](rules/email.smtp-quoted-local.md) | general | validate-email | "\"a\\ b\"@example.com" | true | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.quoted-at-sign](../cases/email-syntax-boundaries.json) | [email.smtp-quoted-local](rules/email.smtp-quoted-local.md) | general | validate-email | "\"a@b\"@example.com" | true | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.quoted-tab](../cases/email-syntax-boundaries.json) | [email.smtp-quoted-local](rules/email.smtp-quoted-local.md) | general | validate-email | "\"a\tb\"@example.com" | false | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.quoted-crlf](../cases/email-syntax-boundaries.json) | [email.smtp-quoted-local](rules/email.smtp-quoted-local.md) | general | validate-email | "\"a\r\nb\"@example.com" | false | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.quoted-escaped-tab](../cases/email-syntax-boundaries.json) | [email.smtp-quoted-local](rules/email.smtp-quoted-local.md) | general | validate-email | "\"a\\\tb\"@example.com" | false | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.domain-internal-hyphen](../cases/email-syntax-boundaries.json) | [email.smtp-domain-label-syntax](rules/email.smtp-domain-label-syntax.md) | general | validate-email | "user@a-b.example.com" | true | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.domain-trailing-hyphen](../cases/email-syntax-boundaries.json) | [email.smtp-domain-label-syntax](rules/email.smtp-domain-label-syntax.md) | general | validate-email | "user@ab-.example.com" | false | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.domain-leading-digit](../cases/email-syntax-boundaries.json) | [email.smtp-domain-label-syntax](rules/email.smtp-domain-label-syntax.md) | general | validate-email | "user@1a.example.com" | true | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.domain-empty-label](../cases/email-syntax-boundaries.json) | [email.smtp-domain-label-syntax](rules/email.smtp-domain-label-syntax.md) | general | validate-email | "user@a..example.com" | false | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.empty-input](../cases/email-syntax-boundaries.json) | [email.ascii-mailbox-syntax](rules/email.ascii-mailbox-syntax.md) | general | validate-email | "" | false | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.simple](../cases/email.json) | [email.ascii-mailbox-syntax](rules/email.ascii-mailbox-syntax.md) | general | validate-email | "user@example.com" | true | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.plus-tag](../cases/email.json) | [email.ascii-mailbox-syntax](rules/email.ascii-mailbox-syntax.md) | general | validate-email | "user+tag@example.com" | true | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.special-atom](../cases/email.json) | [email.ascii-mailbox-syntax](rules/email.ascii-mailbox-syntax.md) | general | validate-email | "^_^@example.com" | true | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.quoted-space](../cases/email.json) | [email.ascii-mailbox-syntax](rules/email.ascii-mailbox-syntax.md) | general | validate-email | "\"a b\"@example.com" | true | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.quoted-leading-dot](../cases/email.json) | [email.ascii-mailbox-syntax](rules/email.ascii-mailbox-syntax.md) | general | validate-email | "\".user\"@example.com" | true | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.local-64](../cases/email.json) | [email.smtp-local-length](rules/email.smtp-local-length.md) | general | validate-email | "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa... | true | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.1) |
| [email.local-65](../cases/email.json) | [email.smtp-local-length](rules/email.smtp-local-length.md) | general | validate-email | "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa... | false | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.1) |
| [email.leading-dot](../cases/email.json) | [email.ascii-mailbox-syntax](rules/email.ascii-mailbox-syntax.md) | general | validate-email | ".user@example.com" | false | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.trailing-dot](../cases/email.json) | [email.ascii-mailbox-syntax](rules/email.ascii-mailbox-syntax.md) | general | validate-email | "user.@example.com" | false | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.consecutive-dots](../cases/email.json) | [email.ascii-mailbox-syntax](rules/email.ascii-mailbox-syntax.md) | general | validate-email | "a..b@example.com" | false | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.empty-local](../cases/email.json) | [email.ascii-mailbox-syntax](rules/email.ascii-mailbox-syntax.md) | general | validate-email | "@example.com" | false | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.domain-label-63](../cases/email.json) | [email.dns-label-length](rules/email.dns-label-length.md) | general | validate-email | "user@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa... | true | [standard](https://www.rfc-editor.org/rfc/rfc1035.html#section-2.3.4) |
| [email.domain-label-64](../cases/email.json) | [email.dns-label-length](rules/email.dns-label-length.md) | general | validate-email | "user@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa... | false | [standard](https://www.rfc-editor.org/rfc/rfc1035.html#section-2.3.4) |
| [email.mailbox-254](../cases/email.json) | [email.smtp-path-length](rules/email.smtp-path-length.md) | general | validate-email | "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa... | true | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.3) |
| [email.mailbox-255](../cases/email.json) | [email.smtp-path-length](rules/email.smtp-path-length.md) | general | validate-email | "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa... | false | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.3) |
| [email.non-ascii-local](../cases/email.json) | [email.ascii-mailbox-syntax](rules/email.ascii-mailbox-syntax.md) | general | validate-email | "é@example.com" | false | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/email.md) |
| [email.domain-leading-hyphen](../cases/email.json) | [email.ascii-mailbox-syntax](rules/email.ascii-mailbox-syntax.md) | general | validate-email | "user@-a.example.com" | false | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [email.domain-underscore](../cases/email.json) | [email.ascii-mailbox-syntax](rules/email.ascii-mailbox-syntax.md) | general | validate-email | "user@a_b.example.com" | false | [standard](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2) |
| [name.boundary-ascii-19](../cases/name-boundaries.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "xxxxxxxxxxxxxxxxxxx" | "xxxxxxxxxxxxxxxxxxx" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md) |
| [name.boundary-ascii-20](../cases/name-boundaries.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "xxxxxxxxxxxxxxxxxxxx" | "xxxxxxxxxxxxxxxxxxxx" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md) |
| [name.boundary-ascii-21](../cases/name-boundaries.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "xxxxxxxxxxxxxxxxxxxxx" | "xxxxxxxxxxxxxxxxxxxxx" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md) |
| [name.boundary-multibyte-20](../cases/name-boundaries.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "名名名名名名名名名名名名名名名名名名名名" | "名名名名名名名名名名名名名名名名名名名名" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md) |
| [name.boundary-supplementary-10](../cases/name-boundaries.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷" | "𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md) |
| [name.boundary-combining-20](../cases/name-boundaries.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "éééééééééééééééééééé" | "éééééééééééééééééééé" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md) |
| [name.boundary-space-only](../cases/name-boundaries.json) | [name.nonempty-code-units](rules/name.nonempty-code-units.md) | general | nonempty | " " | true | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md) |
| [name.boundary-empty-nonempty](../cases/name-boundaries.json) | [name.nonempty-code-units](rules/name.nonempty-code-units.md) | general | nonempty | "" | false | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md) |
| [name.boundary-nul-roundtrip](../cases/name-boundaries.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "A\u0000B" | "A\u0000B" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md) |
| [name.boundary-line-break-roundtrip](../cases/name-boundaries.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "A\nB" | "A\nB" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md) |
| [name.literal-null-title](../cases/name-boundaries.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "Null" | "Null" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md) |
| [name.literal-null-upper](../cases/name-boundaries.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "NULL" | "NULL" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md) |
| [name.literal-undefined](../cases/name-boundaries.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "undefined" | "undefined" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md) |
| [name.empty-preserve](../cases/name-boundaries.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "" | "" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md) |
| [name.mononym](../cases/name.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "Sora" | "Sora" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy) |
| [name.diacritic](../cases/name.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "Zoë Example" | "Zoë Example" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy) |
| [name.decomposed](../cases/name.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "Zoë Example" | "Zoë Example" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy) |
| [name.apostrophe](../cases/name.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "Ari O'Example" | "Ari O'Example" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy) |
| [name.hyphen](../cases/name.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "Ari-Lin Example" | "Ari-Lin Example" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy) |
| [name.arabic](../cases/name.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "نور مثال" | "نور مثال" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy) |
| [name.japanese](../cases/name.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "例示 太郎" | "例示 太郎" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy) |
| [name.multiple-parts](../cases/name.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "Ana Luz de Ejemplo" | "Ana Luz de Ejemplo" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy) |
| [name.long](../cases/name.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "ExampleExampleExampleExampleExampleExampleExampleEx... | "ExampleExampleExampleExampleExampleExampleExampleEx... | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy) |
| [name.surrounding-space](../cases/name.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "  Sora Example  " | "  Sora Example  " | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy) |
| [name.supplementary](../cases/name.json) | [name.preserve-original](rules/name.preserve-original.md) | general | preserve | "𠮷野 例" | "𠮷野 例" | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy) |
| [name.empty](../cases/name.json) | [name.nonempty-code-units](rules/name.nonempty-code-units.md) | general | nonempty | "" | false | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy) |
| [phone.ca-fiction-lower](../cases/phone-asia-na.json) | [phone.nanp-e164-representation](rules/phone.nanp-e164-representation.md) | CA | e164 | "(613) 555-0100" | "+16135550100" | [official](https://www.nanpa.com/about) |
| [phone.ca-fiction-upper](../cases/phone-asia-na.json) | [phone.nanp-e164-representation](rules/phone.nanp-e164-representation.md) | CA | e164 | "+16135550199" | "+16135550199" | [official](https://www.nanpa.com/about) |
| [phone.ca-invalid-exchange](../cases/phone-asia-na.json) | [phone.nanp-structure](rules/phone.nanp-structure.md) | CA | validate | "+16131550100" | false | [official](https://www.cnac.ca/about/faq.htm) |
| [phone.us-invalid-area-leading-one](../cases/phone-asia-na.json) | [phone.nanp-structure](rules/phone.nanp-structure.md) | US | validate | "+11025550100" | false | [official](https://www.nanpa.com/about) |
| [phone.us-invalid-exchange-leading-one](../cases/phone-asia-na.json) | [phone.nanp-structure](rules/phone.nanp-structure.md) | US | validate | "+12021550100" | false | [official](https://www.nanpa.com/about) |
| [phone.us-national-one-short](../cases/phone-asia-na.json) | [phone.nanp-structure](rules/phone.nanp-structure.md) | US | validate | "+1202555010" | false | [official](https://www.nanpa.com/about) |
| [phone.cn-191-one-short](../cases/phone-asia-na.json) | [phone.cn-mobile-length](rules/phone.cn-mobile-length.md) | CN | validate | "+861910000000" | false | [official](https://www.ituob.org/issues/1157-en/) |
| [phone.cn-191-one-long](../cases/phone-asia-na.json) | [phone.cn-mobile-length](rules/phone.cn-mobile-length.md) | CN | validate | "+86191000000000" | false | [official](https://www.ituob.org/issues/1157-en/) |
| [phone.cn-167-one-long](../cases/phone-asia-na.json) | [phone.cn-mobile-length](rules/phone.cn-mobile-length.md) | CN | validate | "+86167000000000" | false | [official](https://www.ituob.org/issues/1157-en/) |
| [phone.hk-fixed-one-short](../cases/phone-asia-na.json) | [phone.hk-category-length](rules/phone.hk-category-length.md) | HK | validate | "+8522100000" | false | [official](https://www.ofca.gov.hk/filemanager/ofca/en/content_311/no_plan.pdf) |
| [phone.hk-fixed-one-long](../cases/phone-asia-na.json) | [phone.hk-category-length](rules/phone.hk-category-length.md) | HK | validate | "+852210000000" | false | [official](https://www.ofca.gov.hk/filemanager/ofca/en/content_311/no_plan.pdf) |
| [phone.hk-mass-calling-one-long](../cases/phone-asia-na.json) | [phone.hk-category-length](rules/phone.hk-category-length.md) | HK | validate | "+852900300000" | false | [official](https://www.ofca.gov.hk/filemanager/ofca/en/content_311/no_plan.pdf) |
| [phone.tw-taipei-one-short](../cases/phone-asia-na.json) | [phone.tw-geographic-length](rules/phone.tw-geographic-length.md) | TW | validate | "+88620000000" | false | [official](https://www.ituob.org/issues/1261-en/) |
| [phone.tw-taipei-one-long](../cases/phone-asia-na.json) | [phone.tw-geographic-length](rules/phone.tw-geographic-length.md) | TW | validate | "+8862000000000" | false | [official](https://www.ituob.org/issues/1261-en/) |
| [phone.tw-taoyuan-one-short](../cases/phone-asia-na.json) | [phone.tw-geographic-length](rules/phone.tw-geographic-length.md) | TW | validate | "+8863000000" | false | [official](https://www.ituob.org/issues/1261-en/) |
| [phone.de-drama-first](../cases/phone-eu.json) | [phone.eu-trunk-representation](rules/phone.eu-trunk-representation.md) | DE | e164 | "030 23125 000" | "+493023125000" | [official](https://bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/DramaNumbers/artikel.html) |
| [phone.de-drama-last](../cases/phone-eu.json) | [phone.eu-trunk-representation](rules/phone.eu-trunk-representation.md) | DE | e164 | "030 23125 999" | "+493023125999" | [official](https://bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/DramaNumbers/artikel.html) |
| [phone.de-area-only](../cases/phone-eu.json) | [phone.de-area-subscriber](rules/phone.de-area-subscriber.md) | DE | validate | "030" | false | [official](https://bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/DramaNumbers/artikel.html) |
| [phone.fr-drama-first](../cases/phone-eu.json) | [phone.eu-trunk-representation](rules/phone.eu-trunk-representation.md) | FR | e164 | "01 99 00 00 00" | "+33199000000" | [official](https://www.arcep.fr/uploads/tx_gsavis/25-2215.pdf) |
| [phone.fr-drama-last](../cases/phone-eu.json) | [phone.eu-trunk-representation](rules/phone.eu-trunk-representation.md) | FR | e164 | "01 99 00 99 99" | "+33199009999" | [official](https://www.arcep.fr/uploads/tx_gsavis/25-2215.pdf) |
| [phone.fr-truncated](../cases/phone-eu.json) | [phone.fr-selected-length](rules/phone.fr-selected-length.md) | FR | validate | "019900000" | false | [official](https://www.arcep.fr/uploads/tx_gsavis/25-2215.pdf) |
| [phone.ie-mobile-drama-first](../cases/phone-eu.json) | [phone.eu-trunk-representation](rules/phone.eu-trunk-representation.md) | IE | e164 | "089 011 0000" | "+353890110000" | [official](https://www.comreg.ie/media/2024/04/ComReg-15136R4.pdf) |
| [phone.ie-mobile-drama-last](../cases/phone-eu.json) | [phone.eu-trunk-representation](rules/phone.eu-trunk-representation.md) | IE | e164 | "089 011 0999" | "+353890110999" | [official](https://www.comreg.ie/media/2024/04/ComReg-15136R4.pdf) |
| [phone.ie-mobile-truncated](../cases/phone-eu.json) | [phone.ie-mobile-length](rules/phone.ie-mobile-length.md) | IE | validate | "089011000" | false | [official](https://www.comreg.ie/media/2024/04/ComReg-15136R4.pdf) |
| [phone.it-leading-zero-representation](../cases/phone-eu.json) | [phone.it-significant-zero](rules/phone.it-significant-zero.md) | IT | e164 | "02000" | "+3902000" | [official](https://www.agcom.it/sites/default/files/migration/attachment/Allegato%2020-2-2015.pdf) |
| [phone.it-too-short](../cases/phone-eu.json) | [phone.it-geographic-length](rules/phone.it-geographic-length.md) | IT | validate | "02000" | false | [official](https://www.itu.int/dms_pub/itu-t/oth/02/02/T020200006B0001PDFE.pdf) |
| [phone.it-beyond-switchboard-limit](../cases/phone-eu.json) | [phone.it-geographic-length](rules/phone.it-geographic-length.md) | IT | validate | "0212345678901" | false | [official](https://www.agcom.it/sites/default/files/migration/attachment/Allegato%2020-2-2015.pdf) |
| [phone.es-geographic-one-short](../cases/phone-eu.json) | [phone.es-geographic-length](rules/phone.es-geographic-length.md) | ES | validate | "91222222" | false | [official](https://www.boe.es/buscar/act.php?id=BOE-A-2004-21841) |
| [phone.es-geographic-one-long](../cases/phone-eu.json) | [phone.es-geographic-length](rules/phone.es-geographic-length.md) | ES | validate | "9122222222" | false | [official](https://www.boe.es/buscar/act.php?id=BOE-A-2004-21841) |
| [phone.nl-geographic-one-short](../cases/phone-eu.json) | [phone.nl-geographic-length](rules/phone.nl-geographic-length.md) | NL | validate | "020222222" | false | [official](https://www.acm.nl/system/files/documents/monitor-nummeruitgifte-2024.pdf) |
| [phone.nl-geographic-one-long](../cases/phone-eu.json) | [phone.nl-geographic-length](rules/phone.nl-geographic-length.md) | NL | validate | "02022222222" | false | [official](https://www.acm.nl/system/files/documents/monitor-nummeruitgifte-2024.pdf) |
| [phone.uk-international](../cases/phone.json) | [phone.gb-e164-representation](rules/phone.gb-e164-representation.md) | GB | e164 | "+442079460018" | "+442079460018" | [official](https://www.ituob.org/issues/1117-en/) |
| [phone.uk-national](../cases/phone.json) | [phone.gb-e164-representation](rules/phone.gb-e164-representation.md) | GB | e164 | "020 7946 0018" | "+442079460018" | [official](https://www.ituob.org/issues/1117-en/) |
| [phone.uk-hyphens](../cases/phone.json) | [phone.gb-e164-representation](rules/phone.gb-e164-representation.md) | GB | e164 | "020-7946-0018" | "+442079460018" | [standard](https://www.rfc-editor.org/rfc/rfc3966.html#section-5.1.1) |
| [phone.uk-mobile](../cases/phone.json) | [phone.gb-e164-representation](rules/phone.gb-e164-representation.md) | GB | e164 | "07700 900123" | "+447700900123" | [official](https://www.ituob.org/issues/1117-en/) |
| [phone.us-parentheses](../cases/phone.json) | [phone.nanp-e164-representation](rules/phone.nanp-e164-representation.md) | US | e164 | "(202) 555-0100" | "+12025550100" | [official](https://nanpa.com/about) |
| [phone.uk-national-format](../cases/phone.json) | [phone.national-display](rules/phone.national-display.md) | GB | national | "+442079460018" | "020 7946 0018" | [official](https://www.ofcom.org.uk/siteassets/resources/documents/phones-telecoms-and-internet/information-for-industry/numbering/other/national-numbering-plan.pdf?v=401943#page=17) |
| [phone.us-national-format](../cases/phone.json) | [phone.national-display](rules/phone.national-display.md) | US | national | "+12025550100" | "(202) 555-0100" | [official](https://nanpa.com/about) |
| [phone.uk-valid-pattern](../cases/phone.json) | [phone.gb-numbering-shape](rules/phone.gb-numbering-shape.md) | GB | validate | "+442079460018" | true | [official](https://www.ofcom.org.uk/siteassets/resources/documents/phones-telecoms-and-internet/information-for-industry/numbering/other/national-numbering-plan.pdf?v=401943#page=17) |
| [phone.too-short](../cases/phone.json) | [phone.gb-numbering-shape](rules/phone.gb-numbering-shape.md) | GB | validate | "+44 20" | false | [official](https://www.ofcom.org.uk/siteassets/resources/documents/phones-telecoms-and-internet/information-for-industry/numbering/other/national-numbering-plan.pdf?v=401943#page=17) |
| [phone.overlong-international](../cases/phone.json) | [phone.e164-geographic-length](rules/phone.e164-geographic-length.md) | GB | validate | "+44207946001812345" | false | [standard](https://www.itu.int/rec/dologin_pub.asp?id=T-REC-E.164-202602-I!!PDF-E&lang=e&type=items) |
| [phone.empty](../cases/phone.json) | [phone.full-field-validation](rules/phone.full-field-validation.md) | GB | validate | "" | false | [policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy) |
| [phone.fullwidth](../cases/phone.json) | [phone.fullwidth-digits](rules/phone.fullwidth-digits.md) | GB | e164 | "０２０ ７９４６ ００１８" | "+442079460018" | [standard](https://www.unicode.org/Public/18.0.0/charts/PDF/UFF00.pdf) |
| [phone.prose-extraction](../cases/phone.json) | [phone.full-field-validation](rules/phone.full-field-validation.md) | GB | validate | "Call +44 20 7946 0018 now" | false | [official](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama) |

## Runner and package checks

- [the public ESM API loads cases and runs a filtered collection](../test/api.test.mjs)
- [public execution validates input, adapter IDs, and worker timeout](../test/api.test.mjs)
- [case input length boundary counts UTF-16 code units](../test/api.test.mjs)
- [public API workers run when imported from module eval and stdin](../test/api.test.mjs)
- [literal Null strings remain distinct from null, missing input, and empty strings](../test/api.test.mjs)
- [lightweight subpaths load data and validate without the execution API](../test/api.test.mjs)
- [validation has no transitive Node or external runtime imports](../test/api.test.mjs)
- [the source-backed collection reproduces the reviewed adapter baseline](../test/cli.test.mjs)
- [JSON and NDJSON stdin preserve Unicode inputs](../test/cli.test.mjs)
- [probe accepts raw lines without inventing an expected result](../test/cli.test.mjs)
- [malformed and empty input fail on stderr with no report](../test/cli.test.mjs)
- [strict schema rejects duplicate IDs, unknown keys, path traversal and wrong expectation types](../test/cli.test.mjs)
- [import validates the whole batch and never replaces existing cases](../test/cli.test.mjs)
- [a wrong expected value is a mismatch and strict exits 1](../test/cli.test.mjs)
- [explicit cross-domain comparisons are unsupported, not mismatches](../test/cli.test.mjs)
- [worker timeout terminates execution and returns exit 2](../test/cli.test.mjs)
- [classification preserves errors and unknown expectations](../test/cli.test.mjs)
- [diff detects additions, removals, changed cases, changed behavior and settings](../test/cli.test.mjs)
- [NDJSON results include metadata and Markdown escapes table delimiters](../test/cli.test.mjs)
- [invalid options and filters fail loudly](../test/cli.test.mjs)
- [input size limits stop oversized stdin](../test/cli.test.mjs)
- [curl can pipe a real HTTP response to the CLI](../test/cli.test.mjs)
- [the built package runs without any node_modules and reports missing comparisons](../test/cli.test.mjs)
- [native date marks IANA arithmetic unsupported instead of pretending UTC](../test/cli.test.mjs)
- [sources require a rule classification and exact section](../test/cli.test.mjs)
- [raw lines preserve whitespace-only values and NDJSON diagnostics keep original line numbers](../test/cli.test.mjs)
- [region filters select metadata across domains and optionally include general cases](../test/cli.test.mjs)
- [country labels survive import and export and reject malformed or duplicate values](../test/cli.test.mjs)
- [bounded concurrency preserves case/adapter order and results](../test/concurrency.test.mjs)
- [concurrency rejects unbounded or non-integer limits](../test/concurrency.test.mjs)
- [parallel timeouts produce a result for each selected case](../test/concurrency.test.mjs)
- [optional date parsers preserve invalid dates and the observed year-zero difference](../test/date-libraries.test.mjs)
- [optional date parsers preserve epoch boundaries and require explicit offsets](../test/date-libraries.test.mjs)
- [unimplemented timezone arithmetic remains unsupported instead of borrowing another library](../test/date-libraries.test.mjs)
- [doctor reports actual selected adapters without running cases](../test/diagnostics.test.mjs)
- [structured usage errors preserve stdout and offer available alternatives](../test/diagnostics.test.mjs)
- [missing optional packages have exact install remedies and remain unsupported](../test/diagnostics.test.mjs)
- [email adapters retain practical-policy differences from SMTP syntax](../test/email-adapters.test.mjs)
- [Yup optional empty string stays visible instead of adding required validation](../test/email-adapters.test.mjs)
- [email cannot attach a phone validation rule with the same truth-value shape](../test/email.test.mjs)
- [country-only rule selection excludes general rules unless requested](../test/email.test.mjs)
- [epoch conversion preserves exact values across signed and unsigned 32-bit second boundaries](../test/epoch.test.mjs)
- [epoch conversion uses the explicit offset and rejects ambiguous local input](../test/epoch.test.mjs)
- [rule lint checks references, operation and all country labels](../test/rules.test.mjs)
- [rule parser rejects duplicate IDs, malformed metadata and unsupported scopes](../test/rules.test.mjs)
- [lint CLI distinguishes errors, warnings, strict mode, and malformed input](../test/rules.test.mjs)
- [execution resolves custom rules, snapshots evidence, and rejects incompatible references](../test/rules.test.mjs)
- [legacy report rows remain comparable without rule metadata](../test/rules.test.mjs)

Run `npm test` for regression and integration tests. Run `node scripts/package-smoke.mjs` after building for an isolated tarball install, public ESM imports, native execution, and an optional phone-library installation.

Regenerate this inventory with `node scripts/update-coverage.mjs` after building. Comparison outcomes are published separately in [the measured report](comparisons/latest.md).
