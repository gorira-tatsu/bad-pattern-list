# Library comparison

Generated: 2026-12-10T19:53:20.046Z

Runtime: v24.22.1; ICU 78.3; tzdata 2026a
Dataset SHA-256: 4f33316ffd3b7a15a95f07ccbd9ea3038ee5687feadaec4cd4d8835c2cb5d586
Lock SHA-256: dec0294fc56fd732efd524022d021cdc82f87ee3433c85e636e534a7994e120a
Build SHA-256: 53c8394bbdabb10418a638e32924e2b81899c1ca345461437d784597af9a2543
Source revision: 461a0c83e7903aa0fa6c5b12b2e6198aaac244b3

Counts: {"match":96,"mismatch":0,"unsupported":5,"execution-error":0,"unresolved":0}

Names compare explicit string-preservation policies, not name validity. No global accuracy score is implied.

| Adapter | Version | Settings |
| --- | --- | --- |
| native-json | v24.22.1 | "JSON stringify/parse roundtrip; nonempty means input.length &gt; 0; no trimming" |
| native-date | v24.22.1 | "Strict ISO YYYY-MM-DD validity; arithmetic only in UTC/Etc/UTC" |
| libphonenumber-js | 1.13.18 | "max metadata; extract:false; explicit default country" |
| awesome-phonenumber | 7.8.0 | "default parser; explicit regionCode; E.164/national output if exposed" |
| temporal | 0.5.1 | "ISO calendar; compatible DST disambiguation; strict YYYY-MM-DD validation" |
| luxon | 3.7.2 | "explicit timezone; strict YYYY-MM-DD validation; default DST handling" |
| zod | 4.6.7 | "z.string() for preserve; z.string().min(1) for nonempty; no trimming" |
| valibot | 1.6.0 | "string() for preserve; pipe(string(),minLength(1)) for nonempty; no trimming" |

| Case | Adapter | State | Expected | Actual / reason |
| --- | --- | --- | --- | --- |
| date.leap-2024 | native-date | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.leap-2024 | temporal | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.leap-2024 | luxon | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.not-leap-2023 | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.not-leap-2023 | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.not-leap-2023 | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.century-1900 | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.century-1900 | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.century-1900 | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.century-2000 | native-date | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.century-2000 | temporal | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.century-2000 | luxon | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.april-31 | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.april-31 | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.april-31 | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.month-13 | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.month-13 | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.month-13 | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.ambiguous-slashes | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.ambiguous-slashes | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.ambiguous-slashes | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.spring-day | native-date | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.spring-day | temporal | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.spring-day | luxon | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.autumn-day | native-date | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.autumn-day | temporal | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.autumn-day | luxon | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.spring-elapsed | native-date | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.spring-elapsed | temporal | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.spring-elapsed | luxon | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.tokyo-day | native-date | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.tokyo-day | temporal | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.tokyo-day | luxon | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.half-hour-dst | native-date | unsupported | {"kind":"equals","value":23.5} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.half-hour-dst | temporal | match | {"kind":"equals","value":23.5} | {"kind":"value","value":23.5} |
| date.half-hour-dst | luxon | match | {"kind":"equals","value":23.5} | {"kind":"value","value":23.5} |
| date.utc-day | native-date | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.utc-day | temporal | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.utc-day | luxon | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| name.mononym | native-json | match | {"kind":"equals","value":"Sora"} | {"kind":"value","value":"Sora"} |
| name.mononym | zod | match | {"kind":"equals","value":"Sora"} | {"kind":"value","value":"Sora"} |
| name.mononym | valibot | match | {"kind":"equals","value":"Sora"} | {"kind":"value","value":"Sora"} |
| name.diacritic | native-json | match | {"kind":"equals","value":"Zoë Example"} | {"kind":"value","value":"Zoë Example"} |
| name.diacritic | zod | match | {"kind":"equals","value":"Zoë Example"} | {"kind":"value","value":"Zoë Example"} |
| name.diacritic | valibot | match | {"kind":"equals","value":"Zoë Example"} | {"kind":"value","value":"Zoë Example"} |
| name.decomposed | native-json | match | {"kind":"equals","value":"Zoë Example"} | {"kind":"value","value":"Zoë Example"} |
| name.decomposed | zod | match | {"kind":"equals","value":"Zoë Example"} | {"kind":"value","value":"Zoë Example"} |
| name.decomposed | valibot | match | {"kind":"equals","value":"Zoë Example"} | {"kind":"value","value":"Zoë Example"} |
| name.apostrophe | native-json | match | {"kind":"equals","value":"Ari O'Example"} | {"kind":"value","value":"Ari O'Example"} |
| name.apostrophe | zod | match | {"kind":"equals","value":"Ari O'Example"} | {"kind":"value","value":"Ari O'Example"} |
| name.apostrophe | valibot | match | {"kind":"equals","value":"Ari O'Example"} | {"kind":"value","value":"Ari O'Example"} |
| name.hyphen | native-json | match | {"kind":"equals","value":"Ari-Lin Example"} | {"kind":"value","value":"Ari-Lin Example"} |
| name.hyphen | zod | match | {"kind":"equals","value":"Ari-Lin Example"} | {"kind":"value","value":"Ari-Lin Example"} |
| name.hyphen | valibot | match | {"kind":"equals","value":"Ari-Lin Example"} | {"kind":"value","value":"Ari-Lin Example"} |
| name.arabic | native-json | match | {"kind":"equals","value":"نور مثال"} | {"kind":"value","value":"نور مثال"} |
| name.arabic | zod | match | {"kind":"equals","value":"نور مثال"} | {"kind":"value","value":"نور مثال"} |
| name.arabic | valibot | match | {"kind":"equals","value":"نور مثال"} | {"kind":"value","value":"نور مثال"} |
| name.japanese | native-json | match | {"kind":"equals","value":"例示 太郎"} | {"kind":"value","value":"例示 太郎"} |
| name.japanese | zod | match | {"kind":"equals","value":"例示 太郎"} | {"kind":"value","value":"例示 太郎"} |
| name.japanese | valibot | match | {"kind":"equals","value":"例示 太郎"} | {"kind":"value","value":"例示 太郎"} |
| name.multiple-parts | native-json | match | {"kind":"equals","value":"Ana Luz de Ejemplo"} | {"kind":"value","value":"Ana Luz de Ejemplo"} |
| name.multiple-parts | zod | match | {"kind":"equals","value":"Ana Luz de Ejemplo"} | {"kind":"value","value":"Ana Luz de Ejemplo"} |
| name.multiple-parts | valibot | match | {"kind":"equals","value":"Ana Luz de Ejemplo"} | {"kind":"value","value":"Ana Luz de Ejemplo"} |
| name.long | native-json | match | {"kind":"equals","value":"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"} | {"kind":"value","value":"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"} |
| name.long | zod | match | {"kind":"equals","value":"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"} | {"kind":"value","value":"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"} |
| name.long | valibot | match | {"kind":"equals","value":"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"} | {"kind":"value","value":"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"} |
| name.surrounding-space | native-json | match | {"kind":"equals","value":"  Sora Example  "} | {"kind":"value","value":"  Sora Example  "} |
| name.surrounding-space | zod | match | {"kind":"equals","value":"  Sora Example  "} | {"kind":"value","value":"  Sora Example  "} |
| name.surrounding-space | valibot | match | {"kind":"equals","value":"  Sora Example  "} | {"kind":"value","value":"  Sora Example  "} |
| name.supplementary | native-json | match | {"kind":"equals","value":"𠮷野 例"} | {"kind":"value","value":"𠮷野 例"} |
| name.supplementary | zod | match | {"kind":"equals","value":"𠮷野 例"} | {"kind":"value","value":"𠮷野 例"} |
| name.supplementary | valibot | match | {"kind":"equals","value":"𠮷野 例"} | {"kind":"value","value":"𠮷野 例"} |
| name.empty | native-json | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| name.empty | zod | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| name.empty | valibot | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.uk-international | libphonenumber-js | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.uk-international | awesome-phonenumber | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.uk-national | libphonenumber-js | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.uk-national | awesome-phonenumber | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.uk-hyphens | libphonenumber-js | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.uk-hyphens | awesome-phonenumber | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.uk-mobile | libphonenumber-js | match | {"kind":"equals","value":"+447700900123"} | {"kind":"value","value":"+447700900123"} |
| phone.uk-mobile | awesome-phonenumber | match | {"kind":"equals","value":"+447700900123"} | {"kind":"value","value":"+447700900123"} |
| phone.us-parentheses | libphonenumber-js | match | {"kind":"equals","value":"+12025550100"} | {"kind":"value","value":"+12025550100"} |
| phone.us-parentheses | awesome-phonenumber | match | {"kind":"equals","value":"+12025550100"} | {"kind":"value","value":"+12025550100"} |
| phone.uk-national-format | libphonenumber-js | match | {"kind":"equals","value":"020 7946 0018"} | {"kind":"value","value":"020 7946 0018"} |
| phone.uk-national-format | awesome-phonenumber | match | {"kind":"equals","value":"020 7946 0018"} | {"kind":"value","value":"020 7946 0018"} |
| phone.us-national-format | libphonenumber-js | match | {"kind":"equals","value":"(202) 555-0100"} | {"kind":"value","value":"(202) 555-0100"} |
| phone.us-national-format | awesome-phonenumber | match | {"kind":"equals","value":"(202) 555-0100"} | {"kind":"value","value":"(202) 555-0100"} |
| phone.uk-valid-pattern | libphonenumber-js | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| phone.uk-valid-pattern | awesome-phonenumber | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| phone.too-short | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.too-short | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.overlong-international | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.overlong-international | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.empty | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.empty | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.fullwidth | libphonenumber-js | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.fullwidth | awesome-phonenumber | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.prose-extraction | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.prose-extraction | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |

## Case evidence

### date.leap-2024

Leap day exists in a leap year

2024 is divisible by four and not by 100, so February 29 is accepted.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-2 — Section 2: Gregorian calendar; Appendix C: leap years (accessed 2026-12-10): A Gregorian leap year is divisible by four, except centuries must also be divisible by 400.
- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.7 — Section 5.7: Restrictions (accessed 2026-12-10): The month table limits April to 30 days and February to 28 or 29 according to leap-year status.

### date.not-leap-2023

February does not always have 29 days

2023 is not divisible by four, so February 29 is rejected.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-2 — Section 2: Gregorian calendar; Appendix C: leap years (accessed 2026-12-10): A Gregorian leap year is divisible by four, except centuries must also be divisible by 400.
- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.7 — Section 5.7: Restrictions (accessed 2026-12-10): The month table limits April to 30 days and February to 28 or 29 according to leap-year status.

### date.century-1900

Divisibility by four alone is insufficient

1900 is divisible by 100 but not by 400, so February 29 is rejected.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-2 — Section 2: Gregorian calendar; Appendix C: leap years (accessed 2026-12-10): A Gregorian leap year is divisible by four, except centuries must also be divisible by 400.
- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.7 — Section 5.7: Restrictions (accessed 2026-12-10): The month table limits April to 30 days and February to 28 or 29 according to leap-year status.

### date.century-2000

A century divisible by 400 is a leap year

2000 is divisible by 400, so February 29 is accepted.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-2 — Section 2: Gregorian calendar; Appendix C: leap years (accessed 2026-12-10): A Gregorian leap year is divisible by four, except centuries must also be divisible by 400.
- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.7 — Section 5.7: Restrictions (accessed 2026-12-10): The month table limits April to 30 days and February to 28 or 29 according to leap-year status.

### date.april-31

Months have different lengths

April has 30 days; the strict validation contract rejects April 31 instead of rolling it into May.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.7 — Section 5.7: Restrictions (accessed 2026-12-10): The month table limits April to 30 days and February to 28 or 29 according to leap-year status.

### date.month-13

Overflowing calendar fields must not normalize silently

The full-date month range is 01–12; month 13 is rejected instead of overflowing into the next year.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — Section 5.6: full-date, date-month, date-mday (accessed 2026-12-10): full-date uses four-digit year, hyphen, two-digit month, hyphen, two-digit day; month range is 01 through 12.

### date.ambiguous-slashes

This contract accepts the full-date format only

03/04/2024 does not match the selected full-date grammar. Rejection is this input-format policy, not a claim that localized dates are invalid.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — Section 5.6: full-date, date-month, date-mday (accessed 2026-12-10): full-date uses four-digit year, hyphen, two-digit month, hyphen, two-digit day; month range is 01 through 12.

### date.spring-day

A spring calendar day can take 23 elapsed hours

New York noon March 9 (UTC−05:00) to noon March 10 (UTC−04:00) is 24 − 1 = 23 elapsed hours.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add: calendar and time arithmetic (accessed 2026-12-10): Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [official] https://github.com/eggert/tz/blob/2024b/northamerica#L185-L186 — tzdb 2024b: US rules (lines 185–186); America/New_York (lines 338–343) (accessed 2026-12-10): New York uses base UTC−05:00 and US rules: advance one hour on March 10, 2024; restore standard time on November 3, 2024.

### date.autumn-day

An autumn calendar day can take 25 elapsed hours

New York noon November 2 (UTC−04:00) to noon November 3 (UTC−05:00) is 24 + 1 = 25 elapsed hours.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add: calendar and time arithmetic (accessed 2026-12-10): Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [official] https://github.com/eggert/tz/blob/2024b/northamerica#L185-L186 — tzdb 2024b: US rules (lines 185–186); America/New_York (lines 338–343) (accessed 2026-12-10): New York uses base UTC−05:00 and US rules: advance one hour on March 10, 2024; restore standard time on November 3, 2024.

### date.spring-elapsed

24 elapsed hours remain 24 hours across DST

Adding 24 elapsed hours ends at 13:00 local time after the spring transition; the measured duration remains 24 hours.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add: calendar and time arithmetic (accessed 2026-12-10): Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [official] https://github.com/eggert/tz/blob/2024b/northamerica#L185-L186 — tzdb 2024b: US rules (lines 185–186); America/New_York (lines 338–343) (accessed 2026-12-10): New York uses base UTC−05:00 and US rules: advance one hour on March 10, 2024; restore standard time on November 3, 2024.

### date.tokyo-day

A non-transition day is 24 hours

Tokyo remains at UTC+09:00 from noon March 9 to noon March 10, so the calendar-day increment takes 24 elapsed hours.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add: calendar and time arithmetic (accessed 2026-12-10): Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L2141-L2148 — tzdb 2024b: Japan rules and Asia/Tokyo (accessed 2026-12-10): Tokyo has base UTC+09:00; the listed Japan daylight-saving rules end in 1951, so the 2024 fixture has no offset change.

### date.half-hour-dst

DST changes need not be a whole hour

Lord Howe noon October 5 (UTC+10:30) to noon October 6 (UTC+11:00) is 24 − 0.5 = 23.5 elapsed hours.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add: calendar and time arithmetic (accessed 2026-12-10): Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [official] https://github.com/eggert/tz/blob/2024b/australasia#L208-L213 — tzdb 2024b: LH rules and Australia/Lord_Howe (accessed 2026-12-10): Lord Howe uses UTC+10:30 plus 30 minutes of daylight saving from the first Sunday in October: October 6 in 2024.

### date.utc-day

Year boundaries preserve ordinary UTC calendar-day duration

UTC noon December 31 to noon January 1 spans 24 hours on the ECMAScript timeline used by this contract.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add: calendar and time arithmetic (accessed 2026-12-10): Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [standard] https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-time-values-and-time-range — ECMA-262: Time Values and Time Range (accessed 2026-12-10): ECMAScript time models days with 86,400 seconds and omits leap seconds; UTC has no daylight-saving offset transition.

### name.mononym

A name need not have two parts

Keep the single supplied component; requiring a second component would violate preservation.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy — Project policy (accessed 2026-12-10): preserve returns the identical UTF-16 sequence without trimming, splitting or normalization; nonempty returns whether its length exceeds zero. Neither operation validates identity.
- [guidance] https://www.w3.org/International/questions/qa-personal-names — To split or not to split?; Strategies for splitting up names (accessed 2026-12-10): Name structures vary; requiring a family name or inferring components from word order excludes some users.

### name.diacritic

ASCII-only validation rejects diacritics

Keep the supplied U+00EB character rather than rejecting or replacing it with ASCII.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy — Project policy (accessed 2026-12-10): preserve returns the identical UTF-16 sequence without trimming, splitting or normalization; nonempty returns whether its length exceeds zero. Neither operation validates identity.
- [guidance] https://www.w3.org/International/questions/qa-personal-names — Implications for character support (accessed 2026-12-10): Name collection can require non-Latin scripts and accented characters; Unicode supports these repertoires.

### name.decomposed

Preservation must not silently normalize combining marks

Keep U+0065 U+0308 as supplied; canonical equivalence to U+00EB does not make the strings identical.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy — Project policy (accessed 2026-12-10): preserve returns the identical UTF-16 sequence without trimming, splitting or normalization; nonempty returns whether its length exceeds zero. Neither operation validates identity.
- [standard] https://www.unicode.org/reports/tr15/tr15-58.html#Norm_Forms — UAX #15 revision 58: §1.1 Canonical and Compatibility Equivalence; §1.2 Normalization Forms (accessed 2026-12-10): Canonically equivalent text can have different code-point sequences; normalization transforms representations, so exact preservation must not normalize.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 §6.1.4: The String Type (accessed 2026-12-10): Strings are sequences of UTF-16 code units; supplementary characters use surrogate pairs, and empty strings have zero length.

### name.apostrophe

Punctuation is not automatically invalid

Keep the supplied apostrophe and every other code unit; punctuation is not a reason to rewrite this string.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy — Project policy (accessed 2026-12-10): preserve returns the identical UTF-16 sequence without trimming, splitting or normalization; nonempty returns whether its length exceeds zero. Neither operation validates identity.
- [guidance] https://www.w3.org/International/questions/qa-personal-names — Other things (accessed 2026-12-10): Personal-name fields should allow punctuation such as apostrophes and hyphens.

### name.hyphen

A hyphen need not separate different people

Keep the supplied hyphen; the operation does not split the string into people or name components.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy — Project policy (accessed 2026-12-10): preserve returns the identical UTF-16 sequence without trimming, splitting or normalization; nonempty returns whether its length exceeds zero. Neither operation validates identity.
- [guidance] https://www.w3.org/International/questions/qa-personal-names — Other things (accessed 2026-12-10): Personal-name fields should allow punctuation such as apostrophes and hyphens.

### name.arabic

Non-Latin scripts must be preserved

Keep the supplied Arabic characters and their logical order, without transliteration.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy — Project policy (accessed 2026-12-10): preserve returns the identical UTF-16 sequence without trimming, splitting or normalization; nonempty returns whether its length exceeds zero. Neither operation validates identity.
- [guidance] https://www.w3.org/International/questions/qa-personal-names — Implications for character support (accessed 2026-12-10): Name collection can require non-Latin scripts and accented characters; Unicode supports these repertoires.

### name.japanese

The script does not determine a first/last split

Keep the supplied Japanese characters and space, without inferring or rearranging name components.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy — Project policy (accessed 2026-12-10): preserve returns the identical UTF-16 sequence without trimming, splitting or normalization; nonempty returns whether its length exceeds zero. Neither operation validates identity.
- [guidance] https://www.w3.org/International/questions/qa-personal-names — Implications for character support (accessed 2026-12-10): Name collection can require non-Latin scripts and accented characters; Unicode supports these repertoires.
- [guidance] https://www.w3.org/International/questions/qa-personal-names — To split or not to split?; Strategies for splitting up names (accessed 2026-12-10): Name structures vary; requiring a family name or inferring components from word order excludes some users.

### name.multiple-parts

Spaces do not determine component boundaries

Keep all supplied components and spaces; a two-token reconstruction would lose information.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy — Project policy (accessed 2026-12-10): preserve returns the identical UTF-16 sequence without trimming, splitting or normalization; nonempty returns whether its length exceeds zero. Neither operation validates identity.
- [guidance] https://www.w3.org/International/questions/qa-personal-names — To split or not to split?; Strategies for splitting up names (accessed 2026-12-10): Name structures vary; requiring a family name or inferring components from word order excludes some users.

### name.long

A small arbitrary length limit can reject names

Keep all 84 ASCII characters. This artificial stress string tests truncation, not whether it is a real or legally accepted name.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy — Project policy (accessed 2026-12-10): preserve returns the identical UTF-16 sequence without trimming, splitting or normalization; nonempty returns whether its length exceeds zero. Neither operation validates identity.
- [guidance] https://www.w3.org/International/questions/qa-personal-names — To split or not to split? (accessed 2026-12-10): Allow enough space for longer names; character count and storage byte count are different limits.

### name.surrounding-space

Preserve-original explicitly avoids trimming

Keep both leading and trailing spaces because preserve-original forbids trimming. This is project policy, not a W3C requirement.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy — Project policy (accessed 2026-12-10): preserve returns the identical UTF-16 sequence without trimming, splitting or normalization; nonempty returns whether its length exceeds zero. Neither operation validates identity.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 §6.1.4: The String Type (accessed 2026-12-10): Strings are sequences of UTF-16 code units; supplementary characters use surrogate pairs, and empty strings have zero length.

### name.supplementary

Supplementary code points must survive

Keep U+20BB7 and its UTF-16 surrogate pair intact; splitting or discarding one code unit would corrupt the string.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy — Project policy (accessed 2026-12-10): preserve returns the identical UTF-16 sequence without trimming, splitting or normalization; nonempty returns whether its length exceeds zero. Neither operation validates identity.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 §6.1.4: The String Type (accessed 2026-12-10): Strings are sequences of UTF-16 code units; supplementary characters use surrogate pairs, and empty strings have zero length.

### name.empty

An explicit nonempty policy rejects an empty string

The selected nonempty operation returns false for zero code units. Neither Unicode nor W3C establishes this application requirement.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy — Project policy (accessed 2026-12-10): preserve returns the identical UTF-16 sequence without trimming, splitting or normalization; nonempty returns whether its length exceeds zero. Neither operation validates identity.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 §6.1.4: The String Type (accessed 2026-12-10): Strings are sequences of UTF-16 code units; supplementary characters use surrogate pairs, and empty strings have zero length.

### phone.uk-international

International notation is already normalized

Country code 44 and the national significant number are already in the project canonical ASCII representation.

- [official] https://www.ituob.org/issues/1117-en/ — Telephone Service: United Kingdom +44, Communication of 10.I.2017 (accessed 2026-12-10): Ofcom identifies UK country code 44 and ten-digit mobile national significant numbers.
- [official] https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama — Geographic area: London; Notes (accessed 2026-12-10): 020 7946 0000-0999 is a reserved drama range.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy — Application policy (accessed 2026-12-10): Whole-field input, allowed formatting, and exact output are project choices.

### phone.uk-national

National input needs country context

GB supplies country code 44; remove national prefix 0 and accepted spaces to obtain +442079460018.

- [official] https://www.ituob.org/issues/1117-en/ — Telephone Service: United Kingdom +44, Communication of 10.I.2017 (accessed 2026-12-10): Ofcom identifies UK country code 44 and ten-digit mobile national significant numbers.
- [official] https://www.ofcom.org.uk/siteassets/resources/documents/phones-telecoms-and-internet/information-for-industry/numbering/other/national-numbering-plan.pdf?v=401943#page=17 — B2.1-B2.2; Appendix A, London (accessed 2026-12-10): UK numbers normally have ten digits excluding national prefix 0; 020 identifies London.
- [standard] https://www.itu.int/rec/dologin_pub.asp?id=T-REC-E.164-202602-I!!PDF-E&lang=e&type=items — ITU-T E.164 (02/2026), 7.3.2 (accessed 2026-12-10): The national trunk prefix is excluded from the international number.
- [official] https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama — Geographic area: London; Notes (accessed 2026-12-10): 020 7946 0000-0999 is a reserved drama range.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy — Application policy (accessed 2026-12-10): Whole-field input, allowed formatting, and exact output are project choices.

### phone.uk-hyphens

Separators are formatting, not identity

The project accepts hyphens in this human-entry field; remove them and the UK trunk prefix, then prepend +44. RFC 3966 supplies URI background, not this field grammar.

- [standard] https://www.rfc-editor.org/rfc/rfc3966.html#section-5.1.1 — 5.1.1 Separators; 3 Syntax (accessed 2026-12-10): In tel URIs, hyphens and parentheses are visual separators; spaces are forbidden.
- [standard] https://www.itu.int/rec/dologin_pub.asp?id=T-REC-E.164-202602-I!!PDF-E&lang=e&type=items — ITU-T E.164 (02/2026), 7.3.2 (accessed 2026-12-10): The national trunk prefix is excluded from the international number.
- [official] https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama — Geographic area: London; Notes (accessed 2026-12-10): 020 7946 0000-0999 is a reserved drama range.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy — Application policy (accessed 2026-12-10): Whole-field input, allowed formatting, and exact output are project choices.

### phone.uk-mobile

A trunk zero is removed for this country's international format

The UK reserved mobile fixture has ten significant digits after national prefix 0; international output replaces that prefix with +44.

- [official] https://www.ituob.org/issues/1117-en/ — Telephone Service: United Kingdom +44, Communication of 10.I.2017 (accessed 2026-12-10): Ofcom identifies UK country code 44 and ten-digit mobile national significant numbers.
- [standard] https://www.itu.int/rec/dologin_pub.asp?id=T-REC-E.164-202602-I!!PDF-E&lang=e&type=items — ITU-T E.164 (02/2026), 7.3.2 (accessed 2026-12-10): The national trunk prefix is excluded from the international number.
- [official] https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama — Other telephone numbers: Mobile; Notes (accessed 2026-12-10): 07700 900000-900999 is a reserved drama range.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy — Application policy (accessed 2026-12-10): Whole-field input, allowed formatting, and exact output are project choices.

### phone.us-parentheses

Parentheses do not invalidate a phone number

US context selects NANP country code 1; project input policy accepts parentheses, spaces and hyphens around the ten-digit reserved fixture.

- [official] https://nanpa.com/about — About the North American Numbering Plan (accessed 2026-12-10): Country code 1 precedes ten-digit NANP numbers.
- [official] https://www.nanpa.com/numbering/555-line-numbers — 555 Line Numbers: fictitious non-working numbers (accessed 2026-12-10): 555-0100 through 555-0199 are reserved fictional numbers.
- [standard] https://www.rfc-editor.org/rfc/rfc3966.html#section-5.1.1 — 5.1.1 Separators; 3 Syntax (accessed 2026-12-10): In tel URIs, hyphens and parentheses are visual separators; spaces are forbidden.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy — Application policy (accessed 2026-12-10): Whole-field input, allowed formatting, and exact output are project choices.

### phone.uk-national-format

National display is a separate operation

Restore the UK national prefix and render the London fixture using project-selected 020 7946 0018 spacing; that punctuation is not required by E.164.

- [official] https://www.ofcom.org.uk/siteassets/resources/documents/phones-telecoms-and-internet/information-for-industry/numbering/other/national-numbering-plan.pdf?v=401943#page=17 — B2.1-B2.2; Appendix A, London (accessed 2026-12-10): UK numbers normally have ten digits excluding national prefix 0; 020 identifies London.
- [official] https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama — Geographic area: London; Notes (accessed 2026-12-10): 020 7946 0000-0999 is a reserved drama range.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy — Application policy (accessed 2026-12-10): Whole-field input, allowed formatting, and exact output are project choices.

### phone.us-national-format

National formatting differs between countries

Render the NANP fixture as (202) 555-0100 under project display policy; the exact punctuation is not a NANPA validity rule.

- [official] https://nanpa.com/about — About the North American Numbering Plan (accessed 2026-12-10): Country code 1 precedes ten-digit NANP numbers.
- [official] https://www.nanpa.com/numbering/555-line-numbers — 555 Line Numbers: fictitious non-working numbers (accessed 2026-12-10): 555-0100 through 555-0199 are reserved fictional numbers.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy — Application policy (accessed 2026-12-10): Whole-field input, allowed formatting, and exact output are project choices.

### phone.uk-valid-pattern

Reserved drama numbers can satisfy a numbering pattern without reaching a subscriber

The fixture fits the London numbering shape and is deliberately reserved. True means pattern acceptance only, not allocation or reachability.

- [official] https://www.ofcom.org.uk/siteassets/resources/documents/phones-telecoms-and-internet/information-for-industry/numbering/other/national-numbering-plan.pdf?v=401943#page=17 — B2.1-B2.2; Appendix A, London (accessed 2026-12-10): UK numbers normally have ten digits excluding national prefix 0; 020 identifies London.
- [official] https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama — Geographic area: London; Notes (accessed 2026-12-10): 020 7946 0000-0999 is a reserved drama range.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy — Application policy (accessed 2026-12-10): Whole-field input, allowed formatting, and exact output are project choices.

### phone.too-short

A recognized country code is not enough

After +44, only the London area code 20 remains: the subscriber portion is absent, so this whole number fails the UK numbering shape.

- [official] https://www.ofcom.org.uk/siteassets/resources/documents/phones-telecoms-and-internet/information-for-industry/numbering/other/national-numbering-plan.pdf?v=401943#page=17 — B2.1-B2.2; Appendix A, London (accessed 2026-12-10): UK numbers normally have ten digits excluding national prefix 0; 020 identifies London.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy — Application policy (accessed 2026-12-10): Whole-field input, allowed formatting, and exact output are project choices.

### phone.overlong-international

Geographic international numbers have a length limit

The +44 geographic fixture contains 17 digits, exceeding the E.164 geographic-area limit of 15, so validation returns false.

- [standard] https://www.itu.int/rec/dologin_pub.asp?id=T-REC-E.164-202602-I!!PDF-E&lang=e&type=items — ITU-T E.164 (02/2026), A.3.1.1 (accessed 2026-12-10): Geographic-area international numbers have at most 15 digits.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy — Application policy (accessed 2026-12-10): Whole-field input, allowed formatting, and exact output are project choices.

### phone.empty

Empty input is not a telephone number

This operation validates a supplied telephone number, not form-field optionality; an empty string therefore returns false.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy — Application policy (accessed 2026-12-10): Whole-field input, allowed formatting, and exact output are project choices.

### phone.fullwidth

Fullwidth digits are accepted by an explicit input policy

This project opts into mapping fullwidth decimal digits to ASCII before UK normalization. Unicode defines the mapping but does not require phone validators to accept it.

- [standard] https://www.unicode.org/Public/18.0.0/charts/PDF/UFF00.pdf — Halfwidth and Fullwidth Forms: U+FF10-U+FF19 (accessed 2026-12-10): Fullwidth decimal digits have compatibility mappings to ASCII digits.
- [official] https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama — Geographic area: London; Notes (accessed 2026-12-10): 020 7946 0000-0999 is a reserved drama range.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy — Application policy (accessed 2026-12-10): Whole-field input, allowed formatting, and exact output are project choices.

### phone.prose-extraction

Whole-field validation must not silently extract a substring

The project validates the entire field. Surrounding prose is outside its allowed input policy, even when a recognizable reserved number occurs inside.

- [official] https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama — Geographic area: London; Notes (accessed 2026-12-10): 020 7946 0000-0999 is a reserved drama range.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy — Application policy (accessed 2026-12-10): Whole-field input, allowed formatting, and exact output are project choices.

