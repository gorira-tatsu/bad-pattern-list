# Library comparison

Generated: 2026-12-10T21:47:59.356Z

Runtime: v24.22.1; ICU 78.3; tzdata 2026a
Dataset SHA-256: 2533dc7e6a560df4b7b98233a6304b4b9996f1fa032640e2c95601d3045c73f8
Rules SHA-256: 12109ff706be8ab10205b0d941fa305a1119ccfeb206e67ba2e8fdff9b86641a
Lock SHA-256: 06963b4f832991f3603992886078d90b523567b673d13ac98b71b243d4383f4b
Build SHA-256: d33208ee5b96b39e68db7b0d640fdee75305c1bfc797ec7257f196075b0df505
Source revision: 4b61285f01bdbacd214f5c88a12d2ee12ed21cd5 (working tree modified)

Counts: {"match":575,"mismatch":58,"unsupported":121,"execution-error":0,"unresolved":0}

Names compare explicit string-preservation policies, not name validity. No global accuracy score is implied.

| Adapter | Version | Settings |
| --- | --- | --- |
| csv-parse | 7.0.3 | "sync parse; delimiter comma; record_delimiter CRLF; columns:false; cast:false; trim:false; skip_empty_lines:false; return JSON-encoded string rows" |
| papaparse | 5.7.1 | "parse string; delimiter comma; newline CRLF; header:false; dynamicTyping:false; skipEmptyLines:false; no transforms; return JSON-encoded string rows; parse errors fail" |
| native-json-number | v24.22.1 | "JSON.parse bare integer; BigInt(parsed Number).toString() renders the already-parsed integer exactly, without recovering rounded digits; -0 becomes 0" |
| lossless-json | 4.3.4 | "parse() default LosslessNumber; BigInt(parsed.value).toString() renders the preserved integer text canonically; -0 becomes 0; no Number conversion" |
| native-number | v24.22.1 | "Number conversion then addition/String; toFixed for half-up only; plain decimal input limited to 20 integer and 20 fractional digits" |
| decimal-js | 10.6.0 | "Decimal.clone({precision:50}); string inputs; plus().toFixed() or toFixed(decimalPlaces, explicit rounding); 20 integer and 20 fractional digit limits" |
| native-identifier | v24.22.1 | "Strict ASCII raw input; LEI ROC 00 reserved positions and computed MOD 97-10 digits; Japanese 13-digit checksum; no registry lookup" |
| parse-lei | 0.0.1 | "isValidLEI(input) unchanged; library trims and uppercases; does not enforce reserved 00 positions; no registry lookup" |
| native-json | v24.22.1 | "JSON stringify/parse roundtrip; nonempty means input.length &gt; 0; no trimming" |
| native-date | v24.22.1 | "Strict ISO YYYY-MM-DD validity; arithmetic only in UTC/Etc/UTC; explicit-offset instant to epoch milliseconds" |
| libphonenumber-js | 1.13.18 | "max metadata; extract:false; explicit default country" |
| awesome-phonenumber | 7.8.0 | "default parser; explicit regionCode; E.164/national output if exposed" |
| temporal | 0.5.1 | "ISO calendar; compatible DST disambiguation; strict YYYY-MM-DD validation; explicit-offset instant to epoch milliseconds" |
| luxon | 3.7.2 | "explicit timezone; strict YYYY-MM-DD validation; default DST handling; explicit-offset instant to epoch milliseconds" |
| dayjs | 1.11.23 | "UTC and CustomParseFormat plugins bundled with Day.js; strict YYYY-MM-DD parsing; explicit-offset instants via valueOf(); timezone arithmetic unsupported" |
| date-fns | 4.4.0 | "YYYY-MM-DD syntax gate then parseISO/isValid; explicit-offset parseISO/getTime; timezone arithmetic unsupported" |
| validator-email | 13.15.35 | "isEmail: allow_display_name:false, allow_utf8_local_part:false, require_tld:false, allow_ip_domain:false, ignore_max_length:false; no DNS" |
| zod-email | 4.6.7 | "z.string().email() default practical email pattern; no custom regex, length gate, or DNS" |
| valibot-email | 1.6.0 | "pipe(string(), email()) default common-address pattern; no custom regex, length gate, or DNS" |
| yup-email | 1.7.1 | "string().email().isValid(input, { strict: true }); optional empty string retained; no required(), custom regex, length gate, or DNS" |
| zod | 4.6.7 | "z.string() for preserve; z.string().min(1) for nonempty; no trimming" |
| valibot | 1.6.0 | "string() for preserve; pipe(string(),minLength(1)) for nonempty; no trimming" |

| Case | Rule | Adapter | State | Expected | Actual / reason |
| --- | --- | --- | --- | --- | --- |
| csv.two-records | csv.record-terminator | csv-parse | match | {"kind":"equals","value":"[[\"a\",\"b\"],[\"c\",\"d\"]]"} | {"kind":"value","value":"[[\"a\",\"b\"],[\"c\",\"d\"]]"} |
| csv.two-records | csv.record-terminator | papaparse | match | {"kind":"equals","value":"[[\"a\",\"b\"],[\"c\",\"d\"]]"} | {"kind":"value","value":"[[\"a\",\"b\"],[\"c\",\"d\"]]"} |
| csv.quoted-comma | csv.quoted-fields | csv-parse | match | {"kind":"equals","value":"[[\"a,b\",\"c\"]]"} | {"kind":"value","value":"[[\"a,b\",\"c\"]]"} |
| csv.quoted-comma | csv.quoted-fields | papaparse | match | {"kind":"equals","value":"[[\"a,b\",\"c\"]]"} | {"kind":"value","value":"[[\"a,b\",\"c\"]]"} |
| csv.escaped-quote | csv.quoted-fields | csv-parse | match | {"kind":"equals","value":"[[\"a\\\"b\",\"c\"]]"} | {"kind":"value","value":"[[\"a\\\"b\",\"c\"]]"} |
| csv.escaped-quote | csv.quoted-fields | papaparse | match | {"kind":"equals","value":"[[\"a\\\"b\",\"c\"]]"} | {"kind":"value","value":"[[\"a\\\"b\",\"c\"]]"} |
| csv.embedded-crlf | csv.quoted-fields | csv-parse | match | {"kind":"equals","value":"[[\"a\\r\\nb\",\"c\"]]"} | {"kind":"value","value":"[[\"a\\r\\nb\",\"c\"]]"} |
| csv.embedded-crlf | csv.quoted-fields | papaparse | match | {"kind":"equals","value":"[[\"a\\r\\nb\",\"c\"]]"} | {"kind":"value","value":"[[\"a\\r\\nb\",\"c\"]]"} |
| csv.leading-zeroes | csv.preserve-field-text | csv-parse | match | {"kind":"equals","value":"[[\"007\",\"00012\"]]"} | {"kind":"value","value":"[[\"007\",\"00012\"]]"} |
| csv.leading-zeroes | csv.preserve-field-text | papaparse | match | {"kind":"equals","value":"[[\"007\",\"00012\"]]"} | {"kind":"value","value":"[[\"007\",\"00012\"]]"} |
| csv.large-integer-text | csv.preserve-field-text | csv-parse | match | {"kind":"equals","value":"[[\"9007199254740993\",\"18446744073709551615\"]]"} | {"kind":"value","value":"[[\"9007199254740993\",\"18446744073709551615\"]]"} |
| csv.large-integer-text | csv.preserve-field-text | papaparse | match | {"kind":"equals","value":"[[\"9007199254740993\",\"18446744073709551615\"]]"} | {"kind":"value","value":"[[\"9007199254740993\",\"18446744073709551615\"]]"} |
| csv.null-and-empty | csv.preserve-field-text | csv-parse | match | {"kind":"equals","value":"[[\"NULL\",\"\",\"Null\"]]"} | {"kind":"value","value":"[[\"NULL\",\"\",\"Null\"]]"} |
| csv.null-and-empty | csv.preserve-field-text | papaparse | match | {"kind":"equals","value":"[[\"NULL\",\"\",\"Null\"]]"} | {"kind":"value","value":"[[\"NULL\",\"\",\"Null\"]]"} |
| csv.spaces | csv.preserve-field-text | csv-parse | match | {"kind":"equals","value":"[[\" a \",\" b \"]]"} | {"kind":"value","value":"[[\" a \",\" b \"]]"} |
| csv.spaces | csv.preserve-field-text | papaparse | match | {"kind":"equals","value":"[[\" a \",\" b \"]]"} | {"kind":"value","value":"[[\" a \",\" b \"]]"} |
| csv.empty-quoted | csv.preserve-field-text | csv-parse | match | {"kind":"equals","value":"[[\"\",\"x\"]]"} | {"kind":"value","value":"[[\"\",\"x\"]]"} |
| csv.empty-quoted | csv.preserve-field-text | papaparse | match | {"kind":"equals","value":"[[\"\",\"x\"]]"} | {"kind":"value","value":"[[\"\",\"x\"]]"} |
| csv.final-crlf | csv.record-terminator | csv-parse | match | {"kind":"equals","value":"[[\"a\",\"b\"]]"} | {"kind":"value","value":"[[\"a\",\"b\"]]"} |
| csv.final-crlf | csv.record-terminator | papaparse | mismatch | {"kind":"equals","value":"[[\"a\",\"b\"]]"} | {"kind":"value","value":"[[\"a\",\"b\"],[\"\"]]"} |
| csv.two-records-final-crlf | csv.record-terminator | csv-parse | match | {"kind":"equals","value":"[[\"a\",\"b\"],[\"c\",\"d\"]]"} | {"kind":"value","value":"[[\"a\",\"b\"],[\"c\",\"d\"]]"} |
| csv.two-records-final-crlf | csv.record-terminator | papaparse | mismatch | {"kind":"equals","value":"[[\"a\",\"b\"],[\"c\",\"d\"]]"} | {"kind":"value","value":"[[\"a\",\"b\"],[\"c\",\"d\"],[\"\"]]"} |
| csv.formula-text | csv.preserve-field-text | csv-parse | match | {"kind":"equals","value":"[[\"=1+1\",\"safe\"]]"} | {"kind":"value","value":"[[\"=1+1\",\"safe\"]]"} |
| csv.formula-text | csv.preserve-field-text | papaparse | match | {"kind":"equals","value":"[[\"=1+1\",\"safe\"]]"} | {"kind":"value","value":"[[\"=1+1\",\"safe\"]]"} |
| date.boundary-day-zero | date.full-date-gregorian | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-day-zero | date.full-date-gregorian | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-day-zero | date.full-date-gregorian | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-day-zero | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-day-zero | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-day-one | date.full-date-gregorian | native-date | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-day-one | date.full-date-gregorian | temporal | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-day-one | date.full-date-gregorian | luxon | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-day-one | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-day-one | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-day-31 | date.full-date-gregorian | native-date | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-day-31 | date.full-date-gregorian | temporal | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-day-31 | date.full-date-gregorian | luxon | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-day-31 | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-day-31 | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-day-32 | date.full-date-gregorian | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-day-32 | date.full-date-gregorian | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-day-32 | date.full-date-gregorian | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-day-32 | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-day-32 | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-month-zero | date.full-date-gregorian | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-month-zero | date.full-date-gregorian | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-month-zero | date.full-date-gregorian | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-month-zero | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-month-zero | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-month-12 | date.full-date-gregorian | native-date | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-month-12 | date.full-date-gregorian | temporal | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-month-12 | date.full-date-gregorian | luxon | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-month-12 | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-month-12 | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-feb-28 | date.full-date-gregorian | native-date | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-feb-28 | date.full-date-gregorian | temporal | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-feb-28 | date.full-date-gregorian | luxon | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-feb-28 | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-feb-28 | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-feb-30 | date.full-date-gregorian | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-feb-30 | date.full-date-gregorian | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-feb-30 | date.full-date-gregorian | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-feb-30 | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-feb-30 | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-year-0000 | date.full-date-gregorian | native-date | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-year-0000 | date.full-date-gregorian | temporal | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-year-0000 | date.full-date-gregorian | luxon | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-year-0000 | date.full-date-gregorian | dayjs | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| date.boundary-year-0000 | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-year-9999 | date.full-date-gregorian | native-date | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-year-9999 | date.full-date-gregorian | temporal | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-year-9999 | date.full-date-gregorian | luxon | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-year-9999 | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-year-9999 | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.boundary-year-five-digits | date.full-date-gregorian | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-year-five-digits | date.full-date-gregorian | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-year-five-digits | date.full-date-gregorian | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-year-five-digits | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-year-five-digits | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-year-negative | date.full-date-gregorian | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-year-negative | date.full-date-gregorian | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-year-negative | date.full-date-gregorian | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-year-negative | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-year-negative | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-missing-zero | date.full-date-gregorian | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-missing-zero | date.full-date-gregorian | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-missing-zero | date.full-date-gregorian | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-missing-zero | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-missing-zero | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-trailing-space | date.full-date-gregorian | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-trailing-space | date.full-date-gregorian | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-trailing-space | date.full-date-gregorian | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-trailing-space | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-trailing-space | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-timestamp-in-date | date.full-date-gregorian | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-timestamp-in-date | date.full-date-gregorian | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-timestamp-in-date | date.full-date-gregorian | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-timestamp-in-date | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.boundary-timestamp-in-date | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.epoch-epoch-zero | date.epoch-milliseconds | native-date | match | {"kind":"equals","value":0} | {"kind":"value","value":0} |
| date.epoch-epoch-zero | date.epoch-milliseconds | temporal | match | {"kind":"equals","value":0} | {"kind":"value","value":0} |
| date.epoch-epoch-zero | date.epoch-milliseconds | luxon | match | {"kind":"equals","value":0} | {"kind":"value","value":0} |
| date.epoch-epoch-zero | date.epoch-milliseconds | dayjs | match | {"kind":"equals","value":0} | {"kind":"value","value":0} |
| date.epoch-epoch-zero | date.epoch-milliseconds | date-fns | match | {"kind":"equals","value":0} | {"kind":"value","value":0} |
| date.epoch-2038-before | date.epoch-milliseconds | native-date | match | {"kind":"equals","value":2147483646000} | {"kind":"value","value":2147483646000} |
| date.epoch-2038-before | date.epoch-milliseconds | temporal | match | {"kind":"equals","value":2147483646000} | {"kind":"value","value":2147483646000} |
| date.epoch-2038-before | date.epoch-milliseconds | luxon | match | {"kind":"equals","value":2147483646000} | {"kind":"value","value":2147483646000} |
| date.epoch-2038-before | date.epoch-milliseconds | dayjs | match | {"kind":"equals","value":2147483646000} | {"kind":"value","value":2147483646000} |
| date.epoch-2038-before | date.epoch-milliseconds | date-fns | match | {"kind":"equals","value":2147483646000} | {"kind":"value","value":2147483646000} |
| date.epoch-2038-at | date.epoch-milliseconds | native-date | match | {"kind":"equals","value":2147483647000} | {"kind":"value","value":2147483647000} |
| date.epoch-2038-at | date.epoch-milliseconds | temporal | match | {"kind":"equals","value":2147483647000} | {"kind":"value","value":2147483647000} |
| date.epoch-2038-at | date.epoch-milliseconds | luxon | match | {"kind":"equals","value":2147483647000} | {"kind":"value","value":2147483647000} |
| date.epoch-2038-at | date.epoch-milliseconds | dayjs | match | {"kind":"equals","value":2147483647000} | {"kind":"value","value":2147483647000} |
| date.epoch-2038-at | date.epoch-milliseconds | date-fns | match | {"kind":"equals","value":2147483647000} | {"kind":"value","value":2147483647000} |
| date.epoch-2038-after | date.epoch-milliseconds | native-date | match | {"kind":"equals","value":2147483648000} | {"kind":"value","value":2147483648000} |
| date.epoch-2038-after | date.epoch-milliseconds | temporal | match | {"kind":"equals","value":2147483648000} | {"kind":"value","value":2147483648000} |
| date.epoch-2038-after | date.epoch-milliseconds | luxon | match | {"kind":"equals","value":2147483648000} | {"kind":"value","value":2147483648000} |
| date.epoch-2038-after | date.epoch-milliseconds | dayjs | match | {"kind":"equals","value":2147483648000} | {"kind":"value","value":2147483648000} |
| date.epoch-2038-after | date.epoch-milliseconds | date-fns | match | {"kind":"equals","value":2147483648000} | {"kind":"value","value":2147483648000} |
| date.epoch-1901-before | date.epoch-milliseconds | native-date | match | {"kind":"equals","value":-2147483649000} | {"kind":"value","value":-2147483649000} |
| date.epoch-1901-before | date.epoch-milliseconds | temporal | match | {"kind":"equals","value":-2147483649000} | {"kind":"value","value":-2147483649000} |
| date.epoch-1901-before | date.epoch-milliseconds | luxon | match | {"kind":"equals","value":-2147483649000} | {"kind":"value","value":-2147483649000} |
| date.epoch-1901-before | date.epoch-milliseconds | dayjs | match | {"kind":"equals","value":-2147483649000} | {"kind":"value","value":-2147483649000} |
| date.epoch-1901-before | date.epoch-milliseconds | date-fns | match | {"kind":"equals","value":-2147483649000} | {"kind":"value","value":-2147483649000} |
| date.epoch-1901-at | date.epoch-milliseconds | native-date | match | {"kind":"equals","value":-2147483648000} | {"kind":"value","value":-2147483648000} |
| date.epoch-1901-at | date.epoch-milliseconds | temporal | match | {"kind":"equals","value":-2147483648000} | {"kind":"value","value":-2147483648000} |
| date.epoch-1901-at | date.epoch-milliseconds | luxon | match | {"kind":"equals","value":-2147483648000} | {"kind":"value","value":-2147483648000} |
| date.epoch-1901-at | date.epoch-milliseconds | dayjs | match | {"kind":"equals","value":-2147483648000} | {"kind":"value","value":-2147483648000} |
| date.epoch-1901-at | date.epoch-milliseconds | date-fns | match | {"kind":"equals","value":-2147483648000} | {"kind":"value","value":-2147483648000} |
| date.epoch-1901-after | date.epoch-milliseconds | native-date | match | {"kind":"equals","value":-2147483647000} | {"kind":"value","value":-2147483647000} |
| date.epoch-1901-after | date.epoch-milliseconds | temporal | match | {"kind":"equals","value":-2147483647000} | {"kind":"value","value":-2147483647000} |
| date.epoch-1901-after | date.epoch-milliseconds | luxon | match | {"kind":"equals","value":-2147483647000} | {"kind":"value","value":-2147483647000} |
| date.epoch-1901-after | date.epoch-milliseconds | dayjs | match | {"kind":"equals","value":-2147483647000} | {"kind":"value","value":-2147483647000} |
| date.epoch-1901-after | date.epoch-milliseconds | date-fns | match | {"kind":"equals","value":-2147483647000} | {"kind":"value","value":-2147483647000} |
| date.epoch-2106-before | date.epoch-milliseconds | native-date | match | {"kind":"equals","value":4294967294000} | {"kind":"value","value":4294967294000} |
| date.epoch-2106-before | date.epoch-milliseconds | temporal | match | {"kind":"equals","value":4294967294000} | {"kind":"value","value":4294967294000} |
| date.epoch-2106-before | date.epoch-milliseconds | luxon | match | {"kind":"equals","value":4294967294000} | {"kind":"value","value":4294967294000} |
| date.epoch-2106-before | date.epoch-milliseconds | dayjs | match | {"kind":"equals","value":4294967294000} | {"kind":"value","value":4294967294000} |
| date.epoch-2106-before | date.epoch-milliseconds | date-fns | match | {"kind":"equals","value":4294967294000} | {"kind":"value","value":4294967294000} |
| date.epoch-2106-at | date.epoch-milliseconds | native-date | match | {"kind":"equals","value":4294967295000} | {"kind":"value","value":4294967295000} |
| date.epoch-2106-at | date.epoch-milliseconds | temporal | match | {"kind":"equals","value":4294967295000} | {"kind":"value","value":4294967295000} |
| date.epoch-2106-at | date.epoch-milliseconds | luxon | match | {"kind":"equals","value":4294967295000} | {"kind":"value","value":4294967295000} |
| date.epoch-2106-at | date.epoch-milliseconds | dayjs | match | {"kind":"equals","value":4294967295000} | {"kind":"value","value":4294967295000} |
| date.epoch-2106-at | date.epoch-milliseconds | date-fns | match | {"kind":"equals","value":4294967295000} | {"kind":"value","value":4294967295000} |
| date.epoch-2106-after | date.epoch-milliseconds | native-date | match | {"kind":"equals","value":4294967296000} | {"kind":"value","value":4294967296000} |
| date.epoch-2106-after | date.epoch-milliseconds | temporal | match | {"kind":"equals","value":4294967296000} | {"kind":"value","value":4294967296000} |
| date.epoch-2106-after | date.epoch-milliseconds | luxon | match | {"kind":"equals","value":4294967296000} | {"kind":"value","value":4294967296000} |
| date.epoch-2106-after | date.epoch-milliseconds | dayjs | match | {"kind":"equals","value":4294967296000} | {"kind":"value","value":4294967296000} |
| date.epoch-2106-after | date.epoch-milliseconds | date-fns | match | {"kind":"equals","value":4294967296000} | {"kind":"value","value":4294967296000} |
| date.de-spring | date.eu-calendar-day | native-date | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.de-spring | date.eu-calendar-day | temporal | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.de-spring | date.eu-calendar-day | luxon | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.de-spring | date.eu-calendar-day | dayjs | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.de-spring | date.eu-calendar-day | date-fns | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.de-autumn | date.eu-calendar-day | native-date | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.de-autumn | date.eu-calendar-day | temporal | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.de-autumn | date.eu-calendar-day | luxon | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.de-autumn | date.eu-calendar-day | dayjs | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.de-autumn | date.eu-calendar-day | date-fns | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.de-spring-elapsed | date.elapsed-day-duration | native-date | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.de-spring-elapsed | date.elapsed-day-duration | temporal | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.de-spring-elapsed | date.elapsed-day-duration | luxon | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.de-spring-elapsed | date.elapsed-day-duration | dayjs | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.de-spring-elapsed | date.elapsed-day-duration | date-fns | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.fr-spring | date.eu-calendar-day | native-date | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.fr-spring | date.eu-calendar-day | temporal | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.fr-spring | date.eu-calendar-day | luxon | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.fr-spring | date.eu-calendar-day | dayjs | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.fr-spring | date.eu-calendar-day | date-fns | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.fr-autumn | date.eu-calendar-day | native-date | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.fr-autumn | date.eu-calendar-day | temporal | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.fr-autumn | date.eu-calendar-day | luxon | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.fr-autumn | date.eu-calendar-day | dayjs | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.fr-autumn | date.eu-calendar-day | date-fns | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.it-spring | date.eu-calendar-day | native-date | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.it-spring | date.eu-calendar-day | temporal | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.it-spring | date.eu-calendar-day | luxon | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.it-spring | date.eu-calendar-day | dayjs | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.it-spring | date.eu-calendar-day | date-fns | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.it-autumn | date.eu-calendar-day | native-date | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.it-autumn | date.eu-calendar-day | temporal | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.it-autumn | date.eu-calendar-day | luxon | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.it-autumn | date.eu-calendar-day | dayjs | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.it-autumn | date.eu-calendar-day | date-fns | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.es-spring | date.eu-calendar-day | native-date | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.es-spring | date.eu-calendar-day | temporal | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.es-spring | date.eu-calendar-day | luxon | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.es-spring | date.eu-calendar-day | dayjs | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.es-spring | date.eu-calendar-day | date-fns | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.es-autumn | date.eu-calendar-day | native-date | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.es-autumn | date.eu-calendar-day | temporal | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.es-autumn | date.eu-calendar-day | luxon | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.es-autumn | date.eu-calendar-day | dayjs | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.es-autumn | date.eu-calendar-day | date-fns | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.nl-spring | date.eu-calendar-day | native-date | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.nl-spring | date.eu-calendar-day | temporal | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.nl-spring | date.eu-calendar-day | luxon | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.nl-spring | date.eu-calendar-day | dayjs | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.nl-spring | date.eu-calendar-day | date-fns | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.nl-autumn | date.eu-calendar-day | native-date | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.nl-autumn | date.eu-calendar-day | temporal | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.nl-autumn | date.eu-calendar-day | luxon | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.nl-autumn | date.eu-calendar-day | dayjs | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.nl-autumn | date.eu-calendar-day | date-fns | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ie-spring | date.eu-calendar-day | native-date | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.ie-spring | date.eu-calendar-day | temporal | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.ie-spring | date.eu-calendar-day | luxon | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.ie-spring | date.eu-calendar-day | dayjs | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ie-spring | date.eu-calendar-day | date-fns | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ie-autumn | date.eu-calendar-day | native-date | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.ie-autumn | date.eu-calendar-day | temporal | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.ie-autumn | date.eu-calendar-day | luxon | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.ie-autumn | date.eu-calendar-day | dayjs | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ie-autumn | date.eu-calendar-day | date-fns | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.es-canary-spring | date.eu-calendar-day | native-date | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.es-canary-spring | date.eu-calendar-day | temporal | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.es-canary-spring | date.eu-calendar-day | luxon | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.es-canary-spring | date.eu-calendar-day | dayjs | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.es-canary-spring | date.eu-calendar-day | date-fns | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ca-toronto-spring | date.north-america-calendar-day | native-date | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.ca-toronto-spring | date.north-america-calendar-day | temporal | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.ca-toronto-spring | date.north-america-calendar-day | luxon | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.ca-toronto-spring | date.north-america-calendar-day | dayjs | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ca-toronto-spring | date.north-america-calendar-day | date-fns | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ca-toronto-autumn | date.north-america-calendar-day | native-date | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.ca-toronto-autumn | date.north-america-calendar-day | temporal | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.ca-toronto-autumn | date.north-america-calendar-day | luxon | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.ca-toronto-autumn | date.north-america-calendar-day | dayjs | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ca-toronto-autumn | date.north-america-calendar-day | date-fns | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ca-toronto-spring-elapsed | date.elapsed-day-duration | native-date | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.ca-toronto-spring-elapsed | date.elapsed-day-duration | temporal | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.ca-toronto-spring-elapsed | date.elapsed-day-duration | luxon | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.ca-toronto-spring-elapsed | date.elapsed-day-duration | dayjs | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ca-toronto-spring-elapsed | date.elapsed-day-duration | date-fns | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ca-st-johns-spring | date.north-america-calendar-day | native-date | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.ca-st-johns-spring | date.north-america-calendar-day | temporal | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.ca-st-johns-spring | date.north-america-calendar-day | luxon | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.ca-st-johns-spring | date.north-america-calendar-day | dayjs | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ca-st-johns-spring | date.north-america-calendar-day | date-fns | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ca-st-johns-autumn | date.north-america-calendar-day | native-date | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.ca-st-johns-autumn | date.north-america-calendar-day | temporal | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.ca-st-johns-autumn | date.north-america-calendar-day | luxon | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.ca-st-johns-autumn | date.north-america-calendar-day | dayjs | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ca-st-johns-autumn | date.north-america-calendar-day | date-fns | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ca-regina-no-dst | date.north-america-calendar-day | native-date | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.ca-regina-no-dst | date.north-america-calendar-day | temporal | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.ca-regina-no-dst | date.north-america-calendar-day | luxon | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.ca-regina-no-dst | date.north-america-calendar-day | dayjs | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.ca-regina-no-dst | date.north-america-calendar-day | date-fns | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.us-phoenix-no-dst | date.north-america-calendar-day | native-date | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.us-phoenix-no-dst | date.north-america-calendar-day | temporal | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.us-phoenix-no-dst | date.north-america-calendar-day | luxon | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.us-phoenix-no-dst | date.north-america-calendar-day | dayjs | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.us-phoenix-no-dst | date.north-america-calendar-day | date-fns | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.cn-historical-spring | date.east-asia-calendar-day | native-date | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.cn-historical-spring | date.east-asia-calendar-day | temporal | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.cn-historical-spring | date.east-asia-calendar-day | luxon | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.cn-historical-spring | date.east-asia-calendar-day | dayjs | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.cn-historical-spring | date.east-asia-calendar-day | date-fns | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.cn-historical-autumn | date.east-asia-calendar-day | native-date | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.cn-historical-autumn | date.east-asia-calendar-day | temporal | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.cn-historical-autumn | date.east-asia-calendar-day | luxon | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.cn-historical-autumn | date.east-asia-calendar-day | dayjs | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.cn-historical-autumn | date.east-asia-calendar-day | date-fns | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.cn-year-boundary | date.east-asia-calendar-day | native-date | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.cn-year-boundary | date.east-asia-calendar-day | temporal | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.cn-year-boundary | date.east-asia-calendar-day | luxon | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.cn-year-boundary | date.east-asia-calendar-day | dayjs | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.cn-year-boundary | date.east-asia-calendar-day | date-fns | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.hk-historical-spring | date.east-asia-calendar-day | native-date | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.hk-historical-spring | date.east-asia-calendar-day | temporal | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.hk-historical-spring | date.east-asia-calendar-day | luxon | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.hk-historical-spring | date.east-asia-calendar-day | dayjs | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.hk-historical-spring | date.east-asia-calendar-day | date-fns | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.hk-historical-autumn | date.east-asia-calendar-day | native-date | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.hk-historical-autumn | date.east-asia-calendar-day | temporal | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.hk-historical-autumn | date.east-asia-calendar-day | luxon | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.hk-historical-autumn | date.east-asia-calendar-day | dayjs | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.hk-historical-autumn | date.east-asia-calendar-day | date-fns | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.hk-year-boundary | date.east-asia-calendar-day | native-date | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.hk-year-boundary | date.east-asia-calendar-day | temporal | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.hk-year-boundary | date.east-asia-calendar-day | luxon | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.hk-year-boundary | date.east-asia-calendar-day | dayjs | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.hk-year-boundary | date.east-asia-calendar-day | date-fns | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.tw-historical-spring | date.east-asia-calendar-day | native-date | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.tw-historical-spring | date.east-asia-calendar-day | temporal | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.tw-historical-spring | date.east-asia-calendar-day | luxon | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.tw-historical-spring | date.east-asia-calendar-day | dayjs | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.tw-historical-spring | date.east-asia-calendar-day | date-fns | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.tw-historical-autumn | date.east-asia-calendar-day | native-date | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.tw-historical-autumn | date.east-asia-calendar-day | temporal | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.tw-historical-autumn | date.east-asia-calendar-day | luxon | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.tw-historical-autumn | date.east-asia-calendar-day | dayjs | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.tw-historical-autumn | date.east-asia-calendar-day | date-fns | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.tw-year-boundary | date.east-asia-calendar-day | native-date | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.tw-year-boundary | date.east-asia-calendar-day | temporal | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.tw-year-boundary | date.east-asia-calendar-day | luxon | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.tw-year-boundary | date.east-asia-calendar-day | dayjs | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.tw-year-boundary | date.east-asia-calendar-day | date-fns | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.leap-2024 | date.full-date-gregorian | native-date | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.leap-2024 | date.full-date-gregorian | temporal | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.leap-2024 | date.full-date-gregorian | luxon | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.leap-2024 | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.leap-2024 | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.not-leap-2023 | date.full-date-gregorian | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.not-leap-2023 | date.full-date-gregorian | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.not-leap-2023 | date.full-date-gregorian | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.not-leap-2023 | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.not-leap-2023 | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.century-1900 | date.full-date-gregorian | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.century-1900 | date.full-date-gregorian | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.century-1900 | date.full-date-gregorian | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.century-1900 | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.century-1900 | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.century-2000 | date.full-date-gregorian | native-date | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.century-2000 | date.full-date-gregorian | temporal | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.century-2000 | date.full-date-gregorian | luxon | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.century-2000 | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.century-2000 | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| date.april-31 | date.full-date-gregorian | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.april-31 | date.full-date-gregorian | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.april-31 | date.full-date-gregorian | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.april-31 | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.april-31 | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.month-13 | date.full-date-gregorian | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.month-13 | date.full-date-gregorian | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.month-13 | date.full-date-gregorian | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.month-13 | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.month-13 | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.ambiguous-slashes | date.full-date-gregorian | native-date | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.ambiguous-slashes | date.full-date-gregorian | temporal | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.ambiguous-slashes | date.full-date-gregorian | luxon | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.ambiguous-slashes | date.full-date-gregorian | dayjs | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.ambiguous-slashes | date.full-date-gregorian | date-fns | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| date.spring-day | date.north-america-calendar-day | native-date | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.spring-day | date.north-america-calendar-day | temporal | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.spring-day | date.north-america-calendar-day | luxon | match | {"kind":"equals","value":23} | {"kind":"value","value":23} |
| date.spring-day | date.north-america-calendar-day | dayjs | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.spring-day | date.north-america-calendar-day | date-fns | unsupported | {"kind":"equals","value":23} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.autumn-day | date.north-america-calendar-day | native-date | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.autumn-day | date.north-america-calendar-day | temporal | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.autumn-day | date.north-america-calendar-day | luxon | match | {"kind":"equals","value":25} | {"kind":"value","value":25} |
| date.autumn-day | date.north-america-calendar-day | dayjs | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.autumn-day | date.north-america-calendar-day | date-fns | unsupported | {"kind":"equals","value":25} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.spring-elapsed | date.elapsed-day-duration | native-date | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.spring-elapsed | date.elapsed-day-duration | temporal | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.spring-elapsed | date.elapsed-day-duration | luxon | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.spring-elapsed | date.elapsed-day-duration | dayjs | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.spring-elapsed | date.elapsed-day-duration | date-fns | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.tokyo-day | date.east-asia-calendar-day | native-date | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.tokyo-day | date.east-asia-calendar-day | temporal | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.tokyo-day | date.east-asia-calendar-day | luxon | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.tokyo-day | date.east-asia-calendar-day | dayjs | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.tokyo-day | date.east-asia-calendar-day | date-fns | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.half-hour-dst | date.lord-howe-calendar-day | native-date | unsupported | {"kind":"equals","value":23.5} | {"kind":"unsupported","reason":"Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones"} |
| date.half-hour-dst | date.lord-howe-calendar-day | temporal | match | {"kind":"equals","value":23.5} | {"kind":"value","value":23.5} |
| date.half-hour-dst | date.lord-howe-calendar-day | luxon | match | {"kind":"equals","value":23.5} | {"kind":"value","value":23.5} |
| date.half-hour-dst | date.lord-howe-calendar-day | dayjs | unsupported | {"kind":"equals","value":23.5} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.half-hour-dst | date.lord-howe-calendar-day | date-fns | unsupported | {"kind":"equals","value":23.5} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.utc-day | date.utc-calendar-day | native-date | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.utc-day | date.utc-calendar-day | temporal | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.utc-day | date.utc-calendar-day | luxon | match | {"kind":"equals","value":24} | {"kind":"value","value":24} |
| date.utc-day | date.utc-calendar-day | dayjs | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| date.utc-day | date.utc-calendar-day | date-fns | unsupported | {"kind":"equals","value":24} | {"kind":"unsupported","reason":"This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented"} |
| decimal.add-tenths | decimal.exact-addition | native-number | mismatch | {"kind":"equals","value":"0.3"} | {"kind":"value","value":"0.30000000000000004"} |
| decimal.add-tenths | decimal.exact-addition | decimal-js | match | {"kind":"equals","value":"0.3"} | {"kind":"value","value":"0.3"} |
| decimal.add-seven-tenths | decimal.exact-addition | native-number | mismatch | {"kind":"equals","value":"0.8"} | {"kind":"value","value":"0.7999999999999999"} |
| decimal.add-seven-tenths | decimal.exact-addition | decimal-js | match | {"kind":"equals","value":"0.8"} | {"kind":"value","value":"0.8"} |
| decimal.add-negative-tenths | decimal.exact-addition | native-number | mismatch | {"kind":"equals","value":"-0.3"} | {"kind":"value","value":"-0.30000000000000004"} |
| decimal.add-negative-tenths | decimal.exact-addition | decimal-js | match | {"kind":"equals","value":"-0.3"} | {"kind":"value","value":"-0.3"} |
| decimal.add-integer-successor | decimal.exact-addition | native-number | mismatch | {"kind":"equals","value":"9007199254740993"} | {"kind":"value","value":"9007199254740992"} |
| decimal.add-integer-successor | decimal.exact-addition | decimal-js | match | {"kind":"equals","value":"9007199254740993"} | {"kind":"value","value":"9007199254740993"} |
| decimal.add-integer-cancellation | decimal.exact-addition | native-number | mismatch | {"kind":"equals","value":"1"} | {"kind":"value","value":"0"} |
| decimal.add-integer-cancellation | decimal.exact-addition | decimal-js | match | {"kind":"equals","value":"1"} | {"kind":"value","value":"1"} |
| decimal.add-trailing-zeroes | decimal.exact-addition | native-number | match | {"kind":"equals","value":"3.5"} | {"kind":"value","value":"3.5"} |
| decimal.add-trailing-zeroes | decimal.exact-addition | decimal-js | match | {"kind":"equals","value":"3.5"} | {"kind":"value","value":"3.5"} |
| decimal.round-positive-1005 | decimal.nearest-ties | native-number | mismatch | {"kind":"equals","value":"1.01"} | {"kind":"value","value":"1.00"} |
| decimal.round-positive-1005 | decimal.nearest-ties | decimal-js | match | {"kind":"equals","value":"1.01"} | {"kind":"value","value":"1.01"} |
| decimal.round-positive-2675 | decimal.nearest-ties | native-number | mismatch | {"kind":"equals","value":"2.68"} | {"kind":"value","value":"2.67"} |
| decimal.round-positive-2675 | decimal.nearest-ties | decimal-js | match | {"kind":"equals","value":"2.68"} | {"kind":"value","value":"2.68"} |
| decimal.round-negative-1005 | decimal.nearest-ties | native-number | mismatch | {"kind":"equals","value":"-1.01"} | {"kind":"value","value":"-1.00"} |
| decimal.round-negative-1005 | decimal.nearest-ties | decimal-js | match | {"kind":"equals","value":"-1.01"} | {"kind":"value","value":"-1.01"} |
| decimal.round-negative-2675 | decimal.nearest-ties | native-number | mismatch | {"kind":"equals","value":"-2.68"} | {"kind":"value","value":"-2.67"} |
| decimal.round-negative-2675 | decimal.nearest-ties | decimal-js | match | {"kind":"equals","value":"-2.68"} | {"kind":"value","value":"-2.68"} |
| decimal.round-positive-half-up | decimal.nearest-ties | native-number | match | {"kind":"equals","value":"3"} | {"kind":"value","value":"3"} |
| decimal.round-positive-half-up | decimal.nearest-ties | decimal-js | match | {"kind":"equals","value":"3"} | {"kind":"value","value":"3"} |
| decimal.round-negative-half-up | decimal.nearest-ties | native-number | match | {"kind":"equals","value":"-3"} | {"kind":"value","value":"-3"} |
| decimal.round-negative-half-up | decimal.nearest-ties | decimal-js | match | {"kind":"equals","value":"-3"} | {"kind":"value","value":"-3"} |
| decimal.round-even-lower | decimal.nearest-ties | native-number | unsupported | {"kind":"equals","value":"2"} | {"kind":"unsupported","reason":"Native toFixed has no selectable half-even or toward-zero rounding mode"} |
| decimal.round-even-lower | decimal.nearest-ties | decimal-js | match | {"kind":"equals","value":"2"} | {"kind":"value","value":"2"} |
| decimal.round-even-upper | decimal.nearest-ties | native-number | unsupported | {"kind":"equals","value":"4"} | {"kind":"unsupported","reason":"Native toFixed has no selectable half-even or toward-zero rounding mode"} |
| decimal.round-even-upper | decimal.nearest-ties | decimal-js | match | {"kind":"equals","value":"4"} | {"kind":"value","value":"4"} |
| decimal.round-negative-even-lower | decimal.nearest-ties | native-number | unsupported | {"kind":"equals","value":"-2"} | {"kind":"unsupported","reason":"Native toFixed has no selectable half-even or toward-zero rounding mode"} |
| decimal.round-negative-even-lower | decimal.nearest-ties | decimal-js | match | {"kind":"equals","value":"-2"} | {"kind":"value","value":"-2"} |
| decimal.round-negative-even-upper | decimal.nearest-ties | native-number | unsupported | {"kind":"equals","value":"-4"} | {"kind":"unsupported","reason":"Native toFixed has no selectable half-even or toward-zero rounding mode"} |
| decimal.round-negative-even-upper | decimal.nearest-ties | decimal-js | match | {"kind":"equals","value":"-4"} | {"kind":"value","value":"-4"} |
| decimal.round-positive-truncate | decimal.toward-zero | native-number | unsupported | {"kind":"equals","value":"1.23"} | {"kind":"unsupported","reason":"Native toFixed has no selectable half-even or toward-zero rounding mode"} |
| decimal.round-positive-truncate | decimal.toward-zero | decimal-js | match | {"kind":"equals","value":"1.23"} | {"kind":"value","value":"1.23"} |
| decimal.round-negative-truncate | decimal.toward-zero | native-number | unsupported | {"kind":"equals","value":"-1.23"} | {"kind":"unsupported","reason":"Native toFixed has no selectable half-even or toward-zero rounding mode"} |
| decimal.round-negative-truncate | decimal.toward-zero | decimal-js | match | {"kind":"equals","value":"-1.23"} | {"kind":"value","value":"-1.23"} |
| email.quoted-escaped-quote | email.smtp-quoted-local | validator-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.quoted-escaped-quote | email.smtp-quoted-local | zod-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-escaped-quote | email.smtp-quoted-local | valibot-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-escaped-quote | email.smtp-quoted-local | yup-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-escaped-backslash | email.smtp-quoted-local | validator-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.quoted-escaped-backslash | email.smtp-quoted-local | zod-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-escaped-backslash | email.smtp-quoted-local | valibot-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-escaped-backslash | email.smtp-quoted-local | yup-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-escaped-space | email.smtp-quoted-local | validator-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.quoted-escaped-space | email.smtp-quoted-local | zod-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-escaped-space | email.smtp-quoted-local | valibot-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-escaped-space | email.smtp-quoted-local | yup-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-at-sign | email.smtp-quoted-local | validator-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.quoted-at-sign | email.smtp-quoted-local | zod-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-at-sign | email.smtp-quoted-local | valibot-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-at-sign | email.smtp-quoted-local | yup-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-tab | email.smtp-quoted-local | validator-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.quoted-tab | email.smtp-quoted-local | zod-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.quoted-tab | email.smtp-quoted-local | valibot-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.quoted-tab | email.smtp-quoted-local | yup-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.quoted-crlf | email.smtp-quoted-local | validator-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.quoted-crlf | email.smtp-quoted-local | zod-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.quoted-crlf | email.smtp-quoted-local | valibot-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.quoted-crlf | email.smtp-quoted-local | yup-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.quoted-escaped-tab | email.smtp-quoted-local | validator-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.quoted-escaped-tab | email.smtp-quoted-local | zod-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.quoted-escaped-tab | email.smtp-quoted-local | valibot-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.quoted-escaped-tab | email.smtp-quoted-local | yup-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-internal-hyphen | email.smtp-domain-label-syntax | validator-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.domain-internal-hyphen | email.smtp-domain-label-syntax | zod-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.domain-internal-hyphen | email.smtp-domain-label-syntax | valibot-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.domain-internal-hyphen | email.smtp-domain-label-syntax | yup-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.domain-trailing-hyphen | email.smtp-domain-label-syntax | validator-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-trailing-hyphen | email.smtp-domain-label-syntax | zod-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.domain-trailing-hyphen | email.smtp-domain-label-syntax | valibot-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-trailing-hyphen | email.smtp-domain-label-syntax | yup-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-leading-digit | email.smtp-domain-label-syntax | validator-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.domain-leading-digit | email.smtp-domain-label-syntax | zod-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.domain-leading-digit | email.smtp-domain-label-syntax | valibot-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.domain-leading-digit | email.smtp-domain-label-syntax | yup-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.domain-empty-label | email.smtp-domain-label-syntax | validator-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-empty-label | email.smtp-domain-label-syntax | zod-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-empty-label | email.smtp-domain-label-syntax | valibot-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-empty-label | email.smtp-domain-label-syntax | yup-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.empty-input | email.ascii-mailbox-syntax | validator-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.empty-input | email.ascii-mailbox-syntax | zod-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.empty-input | email.ascii-mailbox-syntax | valibot-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.empty-input | email.ascii-mailbox-syntax | yup-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.simple | email.ascii-mailbox-syntax | validator-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.simple | email.ascii-mailbox-syntax | zod-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.simple | email.ascii-mailbox-syntax | valibot-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.simple | email.ascii-mailbox-syntax | yup-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.plus-tag | email.ascii-mailbox-syntax | validator-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.plus-tag | email.ascii-mailbox-syntax | zod-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.plus-tag | email.ascii-mailbox-syntax | valibot-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.plus-tag | email.ascii-mailbox-syntax | yup-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.special-atom | email.ascii-mailbox-syntax | validator-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.special-atom | email.ascii-mailbox-syntax | zod-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.special-atom | email.ascii-mailbox-syntax | valibot-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.special-atom | email.ascii-mailbox-syntax | yup-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.quoted-space | email.ascii-mailbox-syntax | validator-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.quoted-space | email.ascii-mailbox-syntax | zod-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-space | email.ascii-mailbox-syntax | valibot-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-space | email.ascii-mailbox-syntax | yup-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-leading-dot | email.ascii-mailbox-syntax | validator-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.quoted-leading-dot | email.ascii-mailbox-syntax | zod-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-leading-dot | email.ascii-mailbox-syntax | valibot-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.quoted-leading-dot | email.ascii-mailbox-syntax | yup-email | mismatch | {"kind":"equals","value":true} | {"kind":"value","value":false} |
| email.local-64 | email.smtp-local-length | validator-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.local-64 | email.smtp-local-length | zod-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.local-64 | email.smtp-local-length | valibot-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.local-64 | email.smtp-local-length | yup-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.local-65 | email.smtp-local-length | validator-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.local-65 | email.smtp-local-length | zod-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.local-65 | email.smtp-local-length | valibot-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.local-65 | email.smtp-local-length | yup-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.leading-dot | email.ascii-mailbox-syntax | validator-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.leading-dot | email.ascii-mailbox-syntax | zod-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.leading-dot | email.ascii-mailbox-syntax | valibot-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.leading-dot | email.ascii-mailbox-syntax | yup-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.trailing-dot | email.ascii-mailbox-syntax | validator-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.trailing-dot | email.ascii-mailbox-syntax | zod-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.trailing-dot | email.ascii-mailbox-syntax | valibot-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.trailing-dot | email.ascii-mailbox-syntax | yup-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.consecutive-dots | email.ascii-mailbox-syntax | validator-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.consecutive-dots | email.ascii-mailbox-syntax | zod-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.consecutive-dots | email.ascii-mailbox-syntax | valibot-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.consecutive-dots | email.ascii-mailbox-syntax | yup-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.empty-local | email.ascii-mailbox-syntax | validator-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.empty-local | email.ascii-mailbox-syntax | zod-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.empty-local | email.ascii-mailbox-syntax | valibot-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.empty-local | email.ascii-mailbox-syntax | yup-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-label-63 | email.dns-label-length | validator-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.domain-label-63 | email.dns-label-length | zod-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.domain-label-63 | email.dns-label-length | valibot-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.domain-label-63 | email.dns-label-length | yup-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.domain-label-64 | email.dns-label-length | validator-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-label-64 | email.dns-label-length | zod-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.domain-label-64 | email.dns-label-length | valibot-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.domain-label-64 | email.dns-label-length | yup-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.mailbox-254 | email.smtp-path-length | validator-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.mailbox-254 | email.smtp-path-length | zod-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.mailbox-254 | email.smtp-path-length | valibot-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.mailbox-254 | email.smtp-path-length | yup-email | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| email.mailbox-255 | email.smtp-path-length | validator-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.mailbox-255 | email.smtp-path-length | zod-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.mailbox-255 | email.smtp-path-length | valibot-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.mailbox-255 | email.smtp-path-length | yup-email | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| email.non-ascii-local | email.ascii-mailbox-syntax | validator-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.non-ascii-local | email.ascii-mailbox-syntax | zod-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.non-ascii-local | email.ascii-mailbox-syntax | valibot-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.non-ascii-local | email.ascii-mailbox-syntax | yup-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-leading-hyphen | email.ascii-mailbox-syntax | validator-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-leading-hyphen | email.ascii-mailbox-syntax | zod-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-leading-hyphen | email.ascii-mailbox-syntax | valibot-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-leading-hyphen | email.ascii-mailbox-syntax | yup-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-underscore | email.ascii-mailbox-syntax | validator-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-underscore | email.ascii-mailbox-syntax | zod-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-underscore | email.ascii-mailbox-syntax | valibot-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| email.domain-underscore | email.ascii-mailbox-syntax | yup-email | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.lei-official-example | identifier.lei-roc-checksum | native-identifier | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| identifier.lei-official-example | identifier.lei-roc-checksum | parse-lei | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| identifier.lei-altered-check | identifier.lei-roc-checksum | native-identifier | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.lei-altered-check | identifier.lei-roc-checksum | parse-lei | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.lei-short | identifier.lei-roc-checksum | native-identifier | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.lei-short | identifier.lei-roc-checksum | parse-lei | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.lei-long | identifier.lei-roc-checksum | native-identifier | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.lei-long | identifier.lei-roc-checksum | parse-lei | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.lei-lowercase | identifier.lei-roc-checksum | native-identifier | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.lei-lowercase | identifier.lei-roc-checksum | parse-lei | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| identifier.lei-padded | identifier.lei-roc-checksum | native-identifier | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.lei-padded | identifier.lei-roc-checksum | parse-lei | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| identifier.lei-reserved-position | identifier.lei-roc-checksum | native-identifier | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.lei-reserved-position | identifier.lei-roc-checksum | parse-lei | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| identifier.lei-check-99 | identifier.lei-roc-checksum | native-identifier | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.lei-check-99 | identifier.lei-roc-checksum | parse-lei | mismatch | {"kind":"equals","value":false} | {"kind":"value","value":true} |
| identifier.lei-synthetic-checksum | identifier.lei-roc-checksum | native-identifier | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| identifier.lei-synthetic-checksum | identifier.lei-roc-checksum | parse-lei | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| identifier.lei-all-zero | identifier.lei-roc-checksum | native-identifier | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.lei-all-zero | identifier.lei-roc-checksum | parse-lei | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.jp-official-example | identifier.jp-corporate-checksum | native-identifier | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| identifier.jp-official-example | identifier.jp-corporate-checksum | parse-lei | unsupported | {"kind":"equals","value":true} | {"kind":"unsupported","reason":"parse-lei implements LEI checks only, not Japanese corporate numbers"} |
| identifier.jp-altered-check | identifier.jp-corporate-checksum | native-identifier | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.jp-altered-check | identifier.jp-corporate-checksum | parse-lei | unsupported | {"kind":"equals","value":false} | {"kind":"unsupported","reason":"parse-lei implements LEI checks only, not Japanese corporate numbers"} |
| identifier.jp-registration-number | identifier.jp-corporate-checksum | native-identifier | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.jp-registration-number | identifier.jp-corporate-checksum | parse-lei | unsupported | {"kind":"equals","value":false} | {"kind":"unsupported","reason":"parse-lei implements LEI checks only, not Japanese corporate numbers"} |
| identifier.jp-too-long | identifier.jp-corporate-checksum | native-identifier | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.jp-too-long | identifier.jp-corporate-checksum | parse-lei | unsupported | {"kind":"equals","value":false} | {"kind":"unsupported","reason":"parse-lei implements LEI checks only, not Japanese corporate numbers"} |
| identifier.jp-fullwidth | identifier.jp-corporate-checksum | native-identifier | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.jp-fullwidth | identifier.jp-corporate-checksum | parse-lei | unsupported | {"kind":"equals","value":false} | {"kind":"unsupported","reason":"parse-lei implements LEI checks only, not Japanese corporate numbers"} |
| identifier.jp-whitespace | identifier.jp-corporate-checksum | native-identifier | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.jp-whitespace | identifier.jp-corporate-checksum | parse-lei | unsupported | {"kind":"equals","value":false} | {"kind":"unsupported","reason":"parse-lei implements LEI checks only, not Japanese corporate numbers"} |
| identifier.jp-zero-base | identifier.jp-corporate-checksum | native-identifier | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| identifier.jp-zero-base | identifier.jp-corporate-checksum | parse-lei | unsupported | {"kind":"equals","value":true} | {"kind":"unsupported","reason":"parse-lei implements LEI checks only, not Japanese corporate numbers"} |
| identifier.jp-all-zero | identifier.jp-corporate-checksum | native-identifier | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| identifier.jp-all-zero | identifier.jp-corporate-checksum | parse-lei | unsupported | {"kind":"equals","value":false} | {"kind":"unsupported","reason":"parse-lei implements LEI checks only, not Japanese corporate numbers"} |
| json.integer-zero | json.exact-integer-value | native-json-number | match | {"kind":"equals","value":"0"} | {"kind":"value","value":"0"} |
| json.integer-zero | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"0"} | {"kind":"value","value":"0"} |
| json.integer-negative-zero | json.exact-integer-value | native-json-number | match | {"kind":"equals","value":"0"} | {"kind":"value","value":"0"} |
| json.integer-negative-zero | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"0"} | {"kind":"value","value":"0"} |
| json.integer-safe-before | json.exact-integer-value | native-json-number | match | {"kind":"equals","value":"9007199254740990"} | {"kind":"value","value":"9007199254740990"} |
| json.integer-safe-before | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"9007199254740990"} | {"kind":"value","value":"9007199254740990"} |
| json.integer-safe-max | json.exact-integer-value | native-json-number | match | {"kind":"equals","value":"9007199254740991"} | {"kind":"value","value":"9007199254740991"} |
| json.integer-safe-max | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"9007199254740991"} | {"kind":"value","value":"9007199254740991"} |
| json.integer-two53 | json.exact-integer-value | native-json-number | match | {"kind":"equals","value":"9007199254740992"} | {"kind":"value","value":"9007199254740992"} |
| json.integer-two53 | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"9007199254740992"} | {"kind":"value","value":"9007199254740992"} |
| json.integer-two53-after | json.exact-integer-value | native-json-number | mismatch | {"kind":"equals","value":"9007199254740993"} | {"kind":"value","value":"9007199254740992"} |
| json.integer-two53-after | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"9007199254740993"} | {"kind":"value","value":"9007199254740993"} |
| json.integer-two53-plus-two | json.exact-integer-value | native-json-number | match | {"kind":"equals","value":"9007199254740994"} | {"kind":"value","value":"9007199254740994"} |
| json.integer-two53-plus-two | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"9007199254740994"} | {"kind":"value","value":"9007199254740994"} |
| json.integer-negative-safe-min | json.exact-integer-value | native-json-number | match | {"kind":"equals","value":"-9007199254740991"} | {"kind":"value","value":"-9007199254740991"} |
| json.integer-negative-safe-min | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"-9007199254740991"} | {"kind":"value","value":"-9007199254740991"} |
| json.integer-negative-two53 | json.exact-integer-value | native-json-number | match | {"kind":"equals","value":"-9007199254740992"} | {"kind":"value","value":"-9007199254740992"} |
| json.integer-negative-two53 | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"-9007199254740992"} | {"kind":"value","value":"-9007199254740992"} |
| json.integer-negative-two53-after | json.exact-integer-value | native-json-number | mismatch | {"kind":"equals","value":"-9007199254740993"} | {"kind":"value","value":"-9007199254740992"} |
| json.integer-negative-two53-after | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"-9007199254740993"} | {"kind":"value","value":"-9007199254740993"} |
| json.integer-int64-max | json.exact-integer-value | native-json-number | mismatch | {"kind":"equals","value":"9223372036854775807"} | {"kind":"value","value":"9223372036854775808"} |
| json.integer-int64-max | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"9223372036854775807"} | {"kind":"value","value":"9223372036854775807"} |
| json.integer-two63 | json.exact-integer-value | native-json-number | match | {"kind":"equals","value":"9223372036854775808"} | {"kind":"value","value":"9223372036854775808"} |
| json.integer-two63 | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"9223372036854775808"} | {"kind":"value","value":"9223372036854775808"} |
| json.integer-two63-after | json.exact-integer-value | native-json-number | mismatch | {"kind":"equals","value":"9223372036854775809"} | {"kind":"value","value":"9223372036854775808"} |
| json.integer-two63-after | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"9223372036854775809"} | {"kind":"value","value":"9223372036854775809"} |
| json.integer-negative-two63 | json.exact-integer-value | native-json-number | match | {"kind":"equals","value":"-9223372036854775808"} | {"kind":"value","value":"-9223372036854775808"} |
| json.integer-negative-two63 | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"-9223372036854775808"} | {"kind":"value","value":"-9223372036854775808"} |
| json.integer-negative-two63-after | json.exact-integer-value | native-json-number | mismatch | {"kind":"equals","value":"-9223372036854775809"} | {"kind":"value","value":"-9223372036854775808"} |
| json.integer-negative-two63-after | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"-9223372036854775809"} | {"kind":"value","value":"-9223372036854775809"} |
| json.integer-uint64-max | json.exact-integer-value | native-json-number | mismatch | {"kind":"equals","value":"18446744073709551615"} | {"kind":"value","value":"18446744073709551616"} |
| json.integer-uint64-max | json.exact-integer-value | lossless-json | match | {"kind":"equals","value":"18446744073709551615"} | {"kind":"value","value":"18446744073709551615"} |
| name.boundary-ascii-19 | name.preserve-original | native-json | match | {"kind":"equals","value":"xxxxxxxxxxxxxxxxxxx"} | {"kind":"value","value":"xxxxxxxxxxxxxxxxxxx"} |
| name.boundary-ascii-19 | name.preserve-original | zod | match | {"kind":"equals","value":"xxxxxxxxxxxxxxxxxxx"} | {"kind":"value","value":"xxxxxxxxxxxxxxxxxxx"} |
| name.boundary-ascii-19 | name.preserve-original | valibot | match | {"kind":"equals","value":"xxxxxxxxxxxxxxxxxxx"} | {"kind":"value","value":"xxxxxxxxxxxxxxxxxxx"} |
| name.boundary-ascii-20 | name.preserve-original | native-json | match | {"kind":"equals","value":"xxxxxxxxxxxxxxxxxxxx"} | {"kind":"value","value":"xxxxxxxxxxxxxxxxxxxx"} |
| name.boundary-ascii-20 | name.preserve-original | zod | match | {"kind":"equals","value":"xxxxxxxxxxxxxxxxxxxx"} | {"kind":"value","value":"xxxxxxxxxxxxxxxxxxxx"} |
| name.boundary-ascii-20 | name.preserve-original | valibot | match | {"kind":"equals","value":"xxxxxxxxxxxxxxxxxxxx"} | {"kind":"value","value":"xxxxxxxxxxxxxxxxxxxx"} |
| name.boundary-ascii-21 | name.preserve-original | native-json | match | {"kind":"equals","value":"xxxxxxxxxxxxxxxxxxxxx"} | {"kind":"value","value":"xxxxxxxxxxxxxxxxxxxxx"} |
| name.boundary-ascii-21 | name.preserve-original | zod | match | {"kind":"equals","value":"xxxxxxxxxxxxxxxxxxxxx"} | {"kind":"value","value":"xxxxxxxxxxxxxxxxxxxxx"} |
| name.boundary-ascii-21 | name.preserve-original | valibot | match | {"kind":"equals","value":"xxxxxxxxxxxxxxxxxxxxx"} | {"kind":"value","value":"xxxxxxxxxxxxxxxxxxxxx"} |
| name.boundary-multibyte-20 | name.preserve-original | native-json | match | {"kind":"equals","value":"名名名名名名名名名名名名名名名名名名名名"} | {"kind":"value","value":"名名名名名名名名名名名名名名名名名名名名"} |
| name.boundary-multibyte-20 | name.preserve-original | zod | match | {"kind":"equals","value":"名名名名名名名名名名名名名名名名名名名名"} | {"kind":"value","value":"名名名名名名名名名名名名名名名名名名名名"} |
| name.boundary-multibyte-20 | name.preserve-original | valibot | match | {"kind":"equals","value":"名名名名名名名名名名名名名名名名名名名名"} | {"kind":"value","value":"名名名名名名名名名名名名名名名名名名名名"} |
| name.boundary-supplementary-10 | name.preserve-original | native-json | match | {"kind":"equals","value":"𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷"} | {"kind":"value","value":"𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷"} |
| name.boundary-supplementary-10 | name.preserve-original | zod | match | {"kind":"equals","value":"𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷"} | {"kind":"value","value":"𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷"} |
| name.boundary-supplementary-10 | name.preserve-original | valibot | match | {"kind":"equals","value":"𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷"} | {"kind":"value","value":"𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷"} |
| name.boundary-combining-20 | name.preserve-original | native-json | match | {"kind":"equals","value":"éééééééééééééééééééé"} | {"kind":"value","value":"éééééééééééééééééééé"} |
| name.boundary-combining-20 | name.preserve-original | zod | match | {"kind":"equals","value":"éééééééééééééééééééé"} | {"kind":"value","value":"éééééééééééééééééééé"} |
| name.boundary-combining-20 | name.preserve-original | valibot | match | {"kind":"equals","value":"éééééééééééééééééééé"} | {"kind":"value","value":"éééééééééééééééééééé"} |
| name.boundary-space-only | name.nonempty-code-units | native-json | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| name.boundary-space-only | name.nonempty-code-units | zod | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| name.boundary-space-only | name.nonempty-code-units | valibot | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| name.boundary-empty-nonempty | name.nonempty-code-units | native-json | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| name.boundary-empty-nonempty | name.nonempty-code-units | zod | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| name.boundary-empty-nonempty | name.nonempty-code-units | valibot | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| name.boundary-nul-roundtrip | name.preserve-original | native-json | match | {"kind":"equals","value":"A\u0000B"} | {"kind":"value","value":"A\u0000B"} |
| name.boundary-nul-roundtrip | name.preserve-original | zod | match | {"kind":"equals","value":"A\u0000B"} | {"kind":"value","value":"A\u0000B"} |
| name.boundary-nul-roundtrip | name.preserve-original | valibot | match | {"kind":"equals","value":"A\u0000B"} | {"kind":"value","value":"A\u0000B"} |
| name.boundary-line-break-roundtrip | name.preserve-original | native-json | match | {"kind":"equals","value":"A\nB"} | {"kind":"value","value":"A\nB"} |
| name.boundary-line-break-roundtrip | name.preserve-original | zod | match | {"kind":"equals","value":"A\nB"} | {"kind":"value","value":"A\nB"} |
| name.boundary-line-break-roundtrip | name.preserve-original | valibot | match | {"kind":"equals","value":"A\nB"} | {"kind":"value","value":"A\nB"} |
| name.literal-null-title | name.preserve-original | native-json | match | {"kind":"equals","value":"Null"} | {"kind":"value","value":"Null"} |
| name.literal-null-title | name.preserve-original | zod | match | {"kind":"equals","value":"Null"} | {"kind":"value","value":"Null"} |
| name.literal-null-title | name.preserve-original | valibot | match | {"kind":"equals","value":"Null"} | {"kind":"value","value":"Null"} |
| name.literal-null-upper | name.preserve-original | native-json | match | {"kind":"equals","value":"NULL"} | {"kind":"value","value":"NULL"} |
| name.literal-null-upper | name.preserve-original | zod | match | {"kind":"equals","value":"NULL"} | {"kind":"value","value":"NULL"} |
| name.literal-null-upper | name.preserve-original | valibot | match | {"kind":"equals","value":"NULL"} | {"kind":"value","value":"NULL"} |
| name.literal-undefined | name.preserve-original | native-json | match | {"kind":"equals","value":"undefined"} | {"kind":"value","value":"undefined"} |
| name.literal-undefined | name.preserve-original | zod | match | {"kind":"equals","value":"undefined"} | {"kind":"value","value":"undefined"} |
| name.literal-undefined | name.preserve-original | valibot | match | {"kind":"equals","value":"undefined"} | {"kind":"value","value":"undefined"} |
| name.empty-preserve | name.preserve-original | native-json | match | {"kind":"equals","value":""} | {"kind":"value","value":""} |
| name.empty-preserve | name.preserve-original | zod | match | {"kind":"equals","value":""} | {"kind":"value","value":""} |
| name.empty-preserve | name.preserve-original | valibot | match | {"kind":"equals","value":""} | {"kind":"value","value":""} |
| name.mononym | name.preserve-original | native-json | match | {"kind":"equals","value":"Sora"} | {"kind":"value","value":"Sora"} |
| name.mononym | name.preserve-original | zod | match | {"kind":"equals","value":"Sora"} | {"kind":"value","value":"Sora"} |
| name.mononym | name.preserve-original | valibot | match | {"kind":"equals","value":"Sora"} | {"kind":"value","value":"Sora"} |
| name.diacritic | name.preserve-original | native-json | match | {"kind":"equals","value":"Zoë Example"} | {"kind":"value","value":"Zoë Example"} |
| name.diacritic | name.preserve-original | zod | match | {"kind":"equals","value":"Zoë Example"} | {"kind":"value","value":"Zoë Example"} |
| name.diacritic | name.preserve-original | valibot | match | {"kind":"equals","value":"Zoë Example"} | {"kind":"value","value":"Zoë Example"} |
| name.decomposed | name.preserve-original | native-json | match | {"kind":"equals","value":"Zoë Example"} | {"kind":"value","value":"Zoë Example"} |
| name.decomposed | name.preserve-original | zod | match | {"kind":"equals","value":"Zoë Example"} | {"kind":"value","value":"Zoë Example"} |
| name.decomposed | name.preserve-original | valibot | match | {"kind":"equals","value":"Zoë Example"} | {"kind":"value","value":"Zoë Example"} |
| name.apostrophe | name.preserve-original | native-json | match | {"kind":"equals","value":"Ari O'Example"} | {"kind":"value","value":"Ari O'Example"} |
| name.apostrophe | name.preserve-original | zod | match | {"kind":"equals","value":"Ari O'Example"} | {"kind":"value","value":"Ari O'Example"} |
| name.apostrophe | name.preserve-original | valibot | match | {"kind":"equals","value":"Ari O'Example"} | {"kind":"value","value":"Ari O'Example"} |
| name.hyphen | name.preserve-original | native-json | match | {"kind":"equals","value":"Ari-Lin Example"} | {"kind":"value","value":"Ari-Lin Example"} |
| name.hyphen | name.preserve-original | zod | match | {"kind":"equals","value":"Ari-Lin Example"} | {"kind":"value","value":"Ari-Lin Example"} |
| name.hyphen | name.preserve-original | valibot | match | {"kind":"equals","value":"Ari-Lin Example"} | {"kind":"value","value":"Ari-Lin Example"} |
| name.arabic | name.preserve-original | native-json | match | {"kind":"equals","value":"نور مثال"} | {"kind":"value","value":"نور مثال"} |
| name.arabic | name.preserve-original | zod | match | {"kind":"equals","value":"نور مثال"} | {"kind":"value","value":"نور مثال"} |
| name.arabic | name.preserve-original | valibot | match | {"kind":"equals","value":"نور مثال"} | {"kind":"value","value":"نور مثال"} |
| name.japanese | name.preserve-original | native-json | match | {"kind":"equals","value":"例示 太郎"} | {"kind":"value","value":"例示 太郎"} |
| name.japanese | name.preserve-original | zod | match | {"kind":"equals","value":"例示 太郎"} | {"kind":"value","value":"例示 太郎"} |
| name.japanese | name.preserve-original | valibot | match | {"kind":"equals","value":"例示 太郎"} | {"kind":"value","value":"例示 太郎"} |
| name.multiple-parts | name.preserve-original | native-json | match | {"kind":"equals","value":"Ana Luz de Ejemplo"} | {"kind":"value","value":"Ana Luz de Ejemplo"} |
| name.multiple-parts | name.preserve-original | zod | match | {"kind":"equals","value":"Ana Luz de Ejemplo"} | {"kind":"value","value":"Ana Luz de Ejemplo"} |
| name.multiple-parts | name.preserve-original | valibot | match | {"kind":"equals","value":"Ana Luz de Ejemplo"} | {"kind":"value","value":"Ana Luz de Ejemplo"} |
| name.long | name.preserve-original | native-json | match | {"kind":"equals","value":"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"} | {"kind":"value","value":"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"} |
| name.long | name.preserve-original | zod | match | {"kind":"equals","value":"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"} | {"kind":"value","value":"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"} |
| name.long | name.preserve-original | valibot | match | {"kind":"equals","value":"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"} | {"kind":"value","value":"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"} |
| name.surrounding-space | name.preserve-original | native-json | match | {"kind":"equals","value":"  Sora Example  "} | {"kind":"value","value":"  Sora Example  "} |
| name.surrounding-space | name.preserve-original | zod | match | {"kind":"equals","value":"  Sora Example  "} | {"kind":"value","value":"  Sora Example  "} |
| name.surrounding-space | name.preserve-original | valibot | match | {"kind":"equals","value":"  Sora Example  "} | {"kind":"value","value":"  Sora Example  "} |
| name.supplementary | name.preserve-original | native-json | match | {"kind":"equals","value":"𠮷野 例"} | {"kind":"value","value":"𠮷野 例"} |
| name.supplementary | name.preserve-original | zod | match | {"kind":"equals","value":"𠮷野 例"} | {"kind":"value","value":"𠮷野 例"} |
| name.supplementary | name.preserve-original | valibot | match | {"kind":"equals","value":"𠮷野 例"} | {"kind":"value","value":"𠮷野 例"} |
| name.empty | name.nonempty-code-units | native-json | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| name.empty | name.nonempty-code-units | zod | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| name.empty | name.nonempty-code-units | valibot | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.ca-fiction-lower | phone.nanp-e164-representation | libphonenumber-js | match | {"kind":"equals","value":"+16135550100"} | {"kind":"value","value":"+16135550100"} |
| phone.ca-fiction-lower | phone.nanp-e164-representation | awesome-phonenumber | match | {"kind":"equals","value":"+16135550100"} | {"kind":"value","value":"+16135550100"} |
| phone.ca-fiction-upper | phone.nanp-e164-representation | libphonenumber-js | match | {"kind":"equals","value":"+16135550199"} | {"kind":"value","value":"+16135550199"} |
| phone.ca-fiction-upper | phone.nanp-e164-representation | awesome-phonenumber | match | {"kind":"equals","value":"+16135550199"} | {"kind":"value","value":"+16135550199"} |
| phone.ca-invalid-exchange | phone.nanp-structure | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.ca-invalid-exchange | phone.nanp-structure | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.us-invalid-area-leading-one | phone.nanp-structure | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.us-invalid-area-leading-one | phone.nanp-structure | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.us-invalid-exchange-leading-one | phone.nanp-structure | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.us-invalid-exchange-leading-one | phone.nanp-structure | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.us-national-one-short | phone.nanp-structure | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.us-national-one-short | phone.nanp-structure | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.cn-191-one-short | phone.cn-mobile-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.cn-191-one-short | phone.cn-mobile-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.cn-191-one-long | phone.cn-mobile-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.cn-191-one-long | phone.cn-mobile-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.cn-167-one-long | phone.cn-mobile-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.cn-167-one-long | phone.cn-mobile-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.hk-fixed-one-short | phone.hk-category-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.hk-fixed-one-short | phone.hk-category-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.hk-fixed-one-long | phone.hk-category-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.hk-fixed-one-long | phone.hk-category-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.hk-mass-calling-one-long | phone.hk-category-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.hk-mass-calling-one-long | phone.hk-category-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.tw-taipei-one-short | phone.tw-geographic-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.tw-taipei-one-short | phone.tw-geographic-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.tw-taipei-one-long | phone.tw-geographic-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.tw-taipei-one-long | phone.tw-geographic-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.tw-taoyuan-one-short | phone.tw-geographic-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.tw-taoyuan-one-short | phone.tw-geographic-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.de-drama-first | phone.eu-trunk-representation | libphonenumber-js | match | {"kind":"equals","value":"+493023125000"} | {"kind":"value","value":"+493023125000"} |
| phone.de-drama-first | phone.eu-trunk-representation | awesome-phonenumber | match | {"kind":"equals","value":"+493023125000"} | {"kind":"value","value":"+493023125000"} |
| phone.de-drama-last | phone.eu-trunk-representation | libphonenumber-js | match | {"kind":"equals","value":"+493023125999"} | {"kind":"value","value":"+493023125999"} |
| phone.de-drama-last | phone.eu-trunk-representation | awesome-phonenumber | match | {"kind":"equals","value":"+493023125999"} | {"kind":"value","value":"+493023125999"} |
| phone.de-area-only | phone.de-area-subscriber | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.de-area-only | phone.de-area-subscriber | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.fr-drama-first | phone.eu-trunk-representation | libphonenumber-js | match | {"kind":"equals","value":"+33199000000"} | {"kind":"value","value":"+33199000000"} |
| phone.fr-drama-first | phone.eu-trunk-representation | awesome-phonenumber | match | {"kind":"equals","value":"+33199000000"} | {"kind":"value","value":"+33199000000"} |
| phone.fr-drama-last | phone.eu-trunk-representation | libphonenumber-js | match | {"kind":"equals","value":"+33199009999"} | {"kind":"value","value":"+33199009999"} |
| phone.fr-drama-last | phone.eu-trunk-representation | awesome-phonenumber | match | {"kind":"equals","value":"+33199009999"} | {"kind":"value","value":"+33199009999"} |
| phone.fr-truncated | phone.fr-selected-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.fr-truncated | phone.fr-selected-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.ie-mobile-drama-first | phone.eu-trunk-representation | libphonenumber-js | match | {"kind":"equals","value":"+353890110000"} | {"kind":"value","value":"+353890110000"} |
| phone.ie-mobile-drama-first | phone.eu-trunk-representation | awesome-phonenumber | match | {"kind":"equals","value":"+353890110000"} | {"kind":"value","value":"+353890110000"} |
| phone.ie-mobile-drama-last | phone.eu-trunk-representation | libphonenumber-js | match | {"kind":"equals","value":"+353890110999"} | {"kind":"value","value":"+353890110999"} |
| phone.ie-mobile-drama-last | phone.eu-trunk-representation | awesome-phonenumber | match | {"kind":"equals","value":"+353890110999"} | {"kind":"value","value":"+353890110999"} |
| phone.ie-mobile-truncated | phone.ie-mobile-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.ie-mobile-truncated | phone.ie-mobile-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.it-leading-zero-representation | phone.it-significant-zero | libphonenumber-js | match | {"kind":"equals","value":"+3902000"} | {"kind":"value","value":"+3902000"} |
| phone.it-leading-zero-representation | phone.it-significant-zero | awesome-phonenumber | match | {"kind":"equals","value":"+3902000"} | {"kind":"value","value":"+3902000"} |
| phone.it-too-short | phone.it-geographic-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.it-too-short | phone.it-geographic-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.it-beyond-switchboard-limit | phone.it-geographic-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.it-beyond-switchboard-limit | phone.it-geographic-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.es-geographic-one-short | phone.es-geographic-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.es-geographic-one-short | phone.es-geographic-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.es-geographic-one-long | phone.es-geographic-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.es-geographic-one-long | phone.es-geographic-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.nl-geographic-one-short | phone.nl-geographic-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.nl-geographic-one-short | phone.nl-geographic-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.nl-geographic-one-long | phone.nl-geographic-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.nl-geographic-one-long | phone.nl-geographic-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.uk-international | phone.gb-e164-representation | libphonenumber-js | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.uk-international | phone.gb-e164-representation | awesome-phonenumber | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.uk-national | phone.gb-e164-representation | libphonenumber-js | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.uk-national | phone.gb-e164-representation | awesome-phonenumber | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.uk-hyphens | phone.gb-e164-representation | libphonenumber-js | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.uk-hyphens | phone.gb-e164-representation | awesome-phonenumber | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.uk-mobile | phone.gb-e164-representation | libphonenumber-js | match | {"kind":"equals","value":"+447700900123"} | {"kind":"value","value":"+447700900123"} |
| phone.uk-mobile | phone.gb-e164-representation | awesome-phonenumber | match | {"kind":"equals","value":"+447700900123"} | {"kind":"value","value":"+447700900123"} |
| phone.us-parentheses | phone.nanp-e164-representation | libphonenumber-js | match | {"kind":"equals","value":"+12025550100"} | {"kind":"value","value":"+12025550100"} |
| phone.us-parentheses | phone.nanp-e164-representation | awesome-phonenumber | match | {"kind":"equals","value":"+12025550100"} | {"kind":"value","value":"+12025550100"} |
| phone.uk-national-format | phone.national-display | libphonenumber-js | match | {"kind":"equals","value":"020 7946 0018"} | {"kind":"value","value":"020 7946 0018"} |
| phone.uk-national-format | phone.national-display | awesome-phonenumber | match | {"kind":"equals","value":"020 7946 0018"} | {"kind":"value","value":"020 7946 0018"} |
| phone.us-national-format | phone.national-display | libphonenumber-js | match | {"kind":"equals","value":"(202) 555-0100"} | {"kind":"value","value":"(202) 555-0100"} |
| phone.us-national-format | phone.national-display | awesome-phonenumber | match | {"kind":"equals","value":"(202) 555-0100"} | {"kind":"value","value":"(202) 555-0100"} |
| phone.uk-valid-pattern | phone.gb-numbering-shape | libphonenumber-js | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| phone.uk-valid-pattern | phone.gb-numbering-shape | awesome-phonenumber | match | {"kind":"equals","value":true} | {"kind":"value","value":true} |
| phone.too-short | phone.gb-numbering-shape | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.too-short | phone.gb-numbering-shape | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.overlong-international | phone.e164-geographic-length | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.overlong-international | phone.e164-geographic-length | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.empty | phone.full-field-validation | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.empty | phone.full-field-validation | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.fullwidth | phone.fullwidth-digits | libphonenumber-js | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.fullwidth | phone.fullwidth-digits | awesome-phonenumber | match | {"kind":"equals","value":"+442079460018"} | {"kind":"value","value":"+442079460018"} |
| phone.prose-extraction | phone.full-field-validation | libphonenumber-js | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |
| phone.prose-extraction | phone.full-field-validation | awesome-phonenumber | match | {"kind":"equals","value":false} | {"kind":"value","value":false} |

## Case evidence

### csv.two-records

CSV field parsing: two-records

The first record is data because the profile declares no header.

- [guidance] https://www.rfc-editor.org/rfc/rfc4180.html#section-2 — RFC 4180 section 2, points 1-3 and file production (accessed 2026-12-10): Records use CRLF. The last record can have an ending line break. A header is optional, and the project profile declares that no header is present.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md — String-table contract, revision 1 (accessed 2026-12-10): Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.

### csv.quoted-comma

CSV field parsing: quoted-comma

A comma inside quotes is field text, not a separator.

- [guidance] https://www.rfc-editor.org/rfc/rfc4180.html#section-2 — RFC 4180 section 2, points 5-7 and escaped production (accessed 2026-12-10): Double quotes enclose fields containing commas or CRLF. A literal quote inside a quoted field is doubled.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md — String-table contract, revision 1 (accessed 2026-12-10): Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.

### csv.escaped-quote

CSV field parsing: escaped-quote

Two quotes inside a quoted field represent one literal quote.

- [guidance] https://www.rfc-editor.org/rfc/rfc4180.html#section-2 — RFC 4180 section 2, points 5-7 and escaped production (accessed 2026-12-10): Double quotes enclose fields containing commas or CRLF. A literal quote inside a quoted field is doubled.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md — String-table contract, revision 1 (accessed 2026-12-10): Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.

### csv.embedded-crlf

CSV field parsing: embedded-crlf

CRLF inside a quoted field remains within that field.

- [guidance] https://www.rfc-editor.org/rfc/rfc4180.html#section-2 — RFC 4180 section 2, points 5-7 and escaped production (accessed 2026-12-10): Double quotes enclose fields containing commas or CRLF. A literal quote inside a quoted field is doubled.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md — String-table contract, revision 1 (accessed 2026-12-10): Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.

### csv.leading-zeroes

CSV field parsing: leading-zeroes

String parsing must not turn zero-prefixed fields into numbers.

- [guidance] https://www.rfc-editor.org/rfc/rfc4180.html#section-2 — RFC 4180 section 2, point 4 and field production (accessed 2026-12-10): Spaces belong to field content. The documented field grammar does not assign numbers, null values, or executable expressions.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md — String-table contract, revision 1 (accessed 2026-12-10): Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.

### csv.large-integer-text

CSV field parsing: large-integer-text

Numeric-looking text must not pass through binary64 conversion.

- [guidance] https://www.rfc-editor.org/rfc/rfc4180.html#section-2 — RFC 4180 section 2, point 4 and field production (accessed 2026-12-10): Spaces belong to field content. The documented field grammar does not assign numbers, null values, or executable expressions.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md — String-table contract, revision 1 (accessed 2026-12-10): Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.

### csv.null-and-empty

CSV field parsing: null-and-empty

Literal NULL, empty text, and mixed-case Null remain distinct string values.

- [guidance] https://www.rfc-editor.org/rfc/rfc4180.html#section-2 — RFC 4180 section 2, point 4 and field production (accessed 2026-12-10): Spaces belong to field content. The documented field grammar does not assign numbers, null values, or executable expressions.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md — String-table contract, revision 1 (accessed 2026-12-10): Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.

### csv.spaces

CSV field parsing: spaces

Unquoted leading and trailing spaces are field content.

- [guidance] https://www.rfc-editor.org/rfc/rfc4180.html#section-2 — RFC 4180 section 2, point 4 and field production (accessed 2026-12-10): Spaces belong to field content. The documented field grammar does not assign numbers, null values, or executable expressions.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md — String-table contract, revision 1 (accessed 2026-12-10): Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.

### csv.empty-quoted

CSV field parsing: empty-quoted

A quoted empty field becomes an empty string, not null.

- [guidance] https://www.rfc-editor.org/rfc/rfc4180.html#section-2 — RFC 4180 section 2, point 4 and field production (accessed 2026-12-10): Spaces belong to field content. The documented field grammar does not assign numbers, null values, or executable expressions.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md — String-table contract, revision 1 (accessed 2026-12-10): Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.

### csv.final-crlf

CSV field parsing: final-crlf

One final CRLF terminates the existing record without adding a record.

- [guidance] https://www.rfc-editor.org/rfc/rfc4180.html#section-2 — RFC 4180 section 2, points 1-3 and file production (accessed 2026-12-10): Records use CRLF. The last record can have an ending line break. A header is optional, and the project profile declares that no header is present.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md — String-table contract, revision 1 (accessed 2026-12-10): Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.

### csv.two-records-final-crlf

CSV field parsing: two-records-final-crlf

An optional final terminator does not change the number of records.

- [guidance] https://www.rfc-editor.org/rfc/rfc4180.html#section-2 — RFC 4180 section 2, points 1-3 and file production (accessed 2026-12-10): Records use CRLF. The last record can have an ending line break. A header is optional, and the project profile declares that no header is present.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md — String-table contract, revision 1 (accessed 2026-12-10): Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.

### csv.formula-text

CSV field parsing: formula-text

The parser returns text without evaluation. This does not establish safety when opening exported data in a spreadsheet.

- [guidance] https://www.rfc-editor.org/rfc/rfc4180.html#section-2 — RFC 4180 section 2, point 4 and field production (accessed 2026-12-10): Spaces belong to field content. The documented field grammar does not assign numbers, null values, or executable expressions.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md — String-table contract, revision 1 (accessed 2026-12-10): Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.

### date.boundary-day-zero

Full-date boundary: day-zero

Accept only the selected four-digit Gregorian full-date grammar with valid calendar fields. Rejecting a timestamp or expanded year is a contract choice, not a claim that other ISO formats are invalid. Year zero follows the proleptic Gregorian convention.

- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — RFC 3339 sections 5.6-5.7 and Appendix C (accessed 2026-12-10): The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.

### date.boundary-day-one

Full-date boundary: day-one

Accept only the selected four-digit Gregorian full-date grammar with valid calendar fields. Rejecting a timestamp or expanded year is a contract choice, not a claim that other ISO formats are invalid. Year zero follows the proleptic Gregorian convention.

- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — RFC 3339 sections 5.6-5.7 and Appendix C (accessed 2026-12-10): The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.

### date.boundary-day-31

Full-date boundary: day-31

Accept only the selected four-digit Gregorian full-date grammar with valid calendar fields. Rejecting a timestamp or expanded year is a contract choice, not a claim that other ISO formats are invalid. Year zero follows the proleptic Gregorian convention.

- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — RFC 3339 sections 5.6-5.7 and Appendix C (accessed 2026-12-10): The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.

### date.boundary-day-32

Full-date boundary: day-32

Accept only the selected four-digit Gregorian full-date grammar with valid calendar fields. Rejecting a timestamp or expanded year is a contract choice, not a claim that other ISO formats are invalid. Year zero follows the proleptic Gregorian convention.

- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — RFC 3339 sections 5.6-5.7 and Appendix C (accessed 2026-12-10): The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.

### date.boundary-month-zero

Full-date boundary: month-zero

Accept only the selected four-digit Gregorian full-date grammar with valid calendar fields. Rejecting a timestamp or expanded year is a contract choice, not a claim that other ISO formats are invalid. Year zero follows the proleptic Gregorian convention.

- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — RFC 3339 sections 5.6-5.7 and Appendix C (accessed 2026-12-10): The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.

### date.boundary-month-12

Full-date boundary: month-12

Accept only the selected four-digit Gregorian full-date grammar with valid calendar fields. Rejecting a timestamp or expanded year is a contract choice, not a claim that other ISO formats are invalid. Year zero follows the proleptic Gregorian convention.

- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — RFC 3339 sections 5.6-5.7 and Appendix C (accessed 2026-12-10): The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.

### date.boundary-feb-28

Full-date boundary: feb-28

Accept only the selected four-digit Gregorian full-date grammar with valid calendar fields. Rejecting a timestamp or expanded year is a contract choice, not a claim that other ISO formats are invalid. Year zero follows the proleptic Gregorian convention.

- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — RFC 3339 sections 5.6-5.7 and Appendix C (accessed 2026-12-10): The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.

### date.boundary-feb-30

Full-date boundary: feb-30

Accept only the selected four-digit Gregorian full-date grammar with valid calendar fields. Rejecting a timestamp or expanded year is a contract choice, not a claim that other ISO formats are invalid. Year zero follows the proleptic Gregorian convention.

- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — RFC 3339 sections 5.6-5.7 and Appendix C (accessed 2026-12-10): The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.

### date.boundary-year-0000

Full-date boundary: year-0000

Accept only the selected four-digit Gregorian full-date grammar with valid calendar fields. Rejecting a timestamp or expanded year is a contract choice, not a claim that other ISO formats are invalid. Year zero follows the proleptic Gregorian convention.

- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — RFC 3339 sections 5.6-5.7 and Appendix C (accessed 2026-12-10): The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.

### date.boundary-year-9999

Full-date boundary: year-9999

Accept only the selected four-digit Gregorian full-date grammar with valid calendar fields. Rejecting a timestamp or expanded year is a contract choice, not a claim that other ISO formats are invalid. Year zero follows the proleptic Gregorian convention.

- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — RFC 3339 sections 5.6-5.7 and Appendix C (accessed 2026-12-10): The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.

### date.boundary-year-five-digits

Full-date boundary: year-five-digits

Accept only the selected four-digit Gregorian full-date grammar with valid calendar fields. Rejecting a timestamp or expanded year is a contract choice, not a claim that other ISO formats are invalid. Year zero follows the proleptic Gregorian convention.

- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — RFC 3339 sections 5.6-5.7 and Appendix C (accessed 2026-12-10): The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.

### date.boundary-year-negative

Full-date boundary: year-negative

Accept only the selected four-digit Gregorian full-date grammar with valid calendar fields. Rejecting a timestamp or expanded year is a contract choice, not a claim that other ISO formats are invalid. Year zero follows the proleptic Gregorian convention.

- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — RFC 3339 sections 5.6-5.7 and Appendix C (accessed 2026-12-10): The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.

### date.boundary-missing-zero

Full-date boundary: missing-zero

Accept only the selected four-digit Gregorian full-date grammar with valid calendar fields. Rejecting a timestamp or expanded year is a contract choice, not a claim that other ISO formats are invalid. Year zero follows the proleptic Gregorian convention.

- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — RFC 3339 sections 5.6-5.7 and Appendix C (accessed 2026-12-10): The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.

### date.boundary-trailing-space

Full-date boundary: trailing-space

Accept only the selected four-digit Gregorian full-date grammar with valid calendar fields. Rejecting a timestamp or expanded year is a contract choice, not a claim that other ISO formats are invalid. Year zero follows the proleptic Gregorian convention.

- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — RFC 3339 sections 5.6-5.7 and Appendix C (accessed 2026-12-10): The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.

### date.boundary-timestamp-in-date

Full-date boundary: timestamp-in-date

Accept only the selected four-digit Gregorian full-date grammar with valid calendar fields. Rejecting a timestamp or expanded year is a contract choice, not a claim that other ISO formats are invalid. Year zero follows the proleptic Gregorian convention.

- [standard] https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6 — RFC 3339 sections 5.6-5.7 and Appendix C (accessed 2026-12-10): The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.

### date.epoch-epoch-zero

Epoch conversion boundary: epoch-zero

Convert the explicit UTC instant to the exact epoch-millisecond count without wrapping or clamping. The fixture targets a storage-width boundary; passing does not establish compatibility with OS time_t, native addons, databases, or wire formats.

- [standard] https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range — ECMA-262 2024 section 21.4.1.1 Time Values and Time Range (accessed 2026-12-10): Time values count integer milliseconds from 1970-01-01T00:00:00Z, ignore leap seconds, and range from -8640000000000000 to 8640000000000000.
- [official] https://man7.org/linux/man-pages/man2/time.2.html — DESCRIPTION and ERRORS (EOVERFLOW) (accessed 2026-12-10): time() counts epoch seconds. A 32-bit time_t ABI overflows at 2038-01-19 03:14:08 UTC even when running on a 64-bit kernel; this is an ABI boundary, not an inherent limit of epoch counting.
- [official] https://tc39.es/proposal-temporal/docs/instant.html — Constructor; epochMilliseconds property (accessed 2026-12-10): Temporal.Instant supports 100 million days on either side of the epoch and exposes integer epoch milliseconds. These fixtures use exact whole seconds, avoiding submillisecond truncation.

### date.epoch-2038-before

Epoch conversion boundary: 2038-before

Convert the explicit UTC instant to the exact epoch-millisecond count without wrapping or clamping. The fixture targets a storage-width boundary; passing does not establish compatibility with OS time_t, native addons, databases, or wire formats.

- [standard] https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range — ECMA-262 2024 section 21.4.1.1 Time Values and Time Range (accessed 2026-12-10): Time values count integer milliseconds from 1970-01-01T00:00:00Z, ignore leap seconds, and range from -8640000000000000 to 8640000000000000.
- [official] https://man7.org/linux/man-pages/man2/time.2.html — DESCRIPTION and ERRORS (EOVERFLOW) (accessed 2026-12-10): time() counts epoch seconds. A 32-bit time_t ABI overflows at 2038-01-19 03:14:08 UTC even when running on a 64-bit kernel; this is an ABI boundary, not an inherent limit of epoch counting.
- [official] https://tc39.es/proposal-temporal/docs/instant.html — Constructor; epochMilliseconds property (accessed 2026-12-10): Temporal.Instant supports 100 million days on either side of the epoch and exposes integer epoch milliseconds. These fixtures use exact whole seconds, avoiding submillisecond truncation.

### date.epoch-2038-at

Epoch conversion boundary: 2038-at

Convert the explicit UTC instant to the exact epoch-millisecond count without wrapping or clamping. The fixture targets a storage-width boundary; passing does not establish compatibility with OS time_t, native addons, databases, or wire formats.

- [standard] https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range — ECMA-262 2024 section 21.4.1.1 Time Values and Time Range (accessed 2026-12-10): Time values count integer milliseconds from 1970-01-01T00:00:00Z, ignore leap seconds, and range from -8640000000000000 to 8640000000000000.
- [official] https://man7.org/linux/man-pages/man2/time.2.html — DESCRIPTION and ERRORS (EOVERFLOW) (accessed 2026-12-10): time() counts epoch seconds. A 32-bit time_t ABI overflows at 2038-01-19 03:14:08 UTC even when running on a 64-bit kernel; this is an ABI boundary, not an inherent limit of epoch counting.
- [official] https://tc39.es/proposal-temporal/docs/instant.html — Constructor; epochMilliseconds property (accessed 2026-12-10): Temporal.Instant supports 100 million days on either side of the epoch and exposes integer epoch milliseconds. These fixtures use exact whole seconds, avoiding submillisecond truncation.

### date.epoch-2038-after

Epoch conversion boundary: 2038-after

Convert the explicit UTC instant to the exact epoch-millisecond count without wrapping or clamping. The fixture targets a storage-width boundary; passing does not establish compatibility with OS time_t, native addons, databases, or wire formats.

- [standard] https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range — ECMA-262 2024 section 21.4.1.1 Time Values and Time Range (accessed 2026-12-10): Time values count integer milliseconds from 1970-01-01T00:00:00Z, ignore leap seconds, and range from -8640000000000000 to 8640000000000000.
- [official] https://man7.org/linux/man-pages/man2/time.2.html — DESCRIPTION and ERRORS (EOVERFLOW) (accessed 2026-12-10): time() counts epoch seconds. A 32-bit time_t ABI overflows at 2038-01-19 03:14:08 UTC even when running on a 64-bit kernel; this is an ABI boundary, not an inherent limit of epoch counting.
- [official] https://tc39.es/proposal-temporal/docs/instant.html — Constructor; epochMilliseconds property (accessed 2026-12-10): Temporal.Instant supports 100 million days on either side of the epoch and exposes integer epoch milliseconds. These fixtures use exact whole seconds, avoiding submillisecond truncation.

### date.epoch-1901-before

Epoch conversion boundary: 1901-before

Convert the explicit UTC instant to the exact epoch-millisecond count without wrapping or clamping. The fixture targets a storage-width boundary; passing does not establish compatibility with OS time_t, native addons, databases, or wire formats.

- [standard] https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range — ECMA-262 2024 section 21.4.1.1 Time Values and Time Range (accessed 2026-12-10): Time values count integer milliseconds from 1970-01-01T00:00:00Z, ignore leap seconds, and range from -8640000000000000 to 8640000000000000.
- [official] https://man7.org/linux/man-pages/man2/time.2.html — DESCRIPTION and ERRORS (EOVERFLOW) (accessed 2026-12-10): time() counts epoch seconds. A 32-bit time_t ABI overflows at 2038-01-19 03:14:08 UTC even when running on a 64-bit kernel; this is an ABI boundary, not an inherent limit of epoch counting.
- [official] https://tc39.es/proposal-temporal/docs/instant.html — Constructor; epochMilliseconds property (accessed 2026-12-10): Temporal.Instant supports 100 million days on either side of the epoch and exposes integer epoch milliseconds. These fixtures use exact whole seconds, avoiding submillisecond truncation.

### date.epoch-1901-at

Epoch conversion boundary: 1901-at

Convert the explicit UTC instant to the exact epoch-millisecond count without wrapping or clamping. The fixture targets a storage-width boundary; passing does not establish compatibility with OS time_t, native addons, databases, or wire formats.

- [standard] https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range — ECMA-262 2024 section 21.4.1.1 Time Values and Time Range (accessed 2026-12-10): Time values count integer milliseconds from 1970-01-01T00:00:00Z, ignore leap seconds, and range from -8640000000000000 to 8640000000000000.
- [official] https://man7.org/linux/man-pages/man2/time.2.html — DESCRIPTION and ERRORS (EOVERFLOW) (accessed 2026-12-10): time() counts epoch seconds. A 32-bit time_t ABI overflows at 2038-01-19 03:14:08 UTC even when running on a 64-bit kernel; this is an ABI boundary, not an inherent limit of epoch counting.
- [official] https://tc39.es/proposal-temporal/docs/instant.html — Constructor; epochMilliseconds property (accessed 2026-12-10): Temporal.Instant supports 100 million days on either side of the epoch and exposes integer epoch milliseconds. These fixtures use exact whole seconds, avoiding submillisecond truncation.

### date.epoch-1901-after

Epoch conversion boundary: 1901-after

Convert the explicit UTC instant to the exact epoch-millisecond count without wrapping or clamping. The fixture targets a storage-width boundary; passing does not establish compatibility with OS time_t, native addons, databases, or wire formats.

- [standard] https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range — ECMA-262 2024 section 21.4.1.1 Time Values and Time Range (accessed 2026-12-10): Time values count integer milliseconds from 1970-01-01T00:00:00Z, ignore leap seconds, and range from -8640000000000000 to 8640000000000000.
- [official] https://man7.org/linux/man-pages/man2/time.2.html — DESCRIPTION and ERRORS (EOVERFLOW) (accessed 2026-12-10): time() counts epoch seconds. A 32-bit time_t ABI overflows at 2038-01-19 03:14:08 UTC even when running on a 64-bit kernel; this is an ABI boundary, not an inherent limit of epoch counting.
- [official] https://tc39.es/proposal-temporal/docs/instant.html — Constructor; epochMilliseconds property (accessed 2026-12-10): Temporal.Instant supports 100 million days on either side of the epoch and exposes integer epoch milliseconds. These fixtures use exact whole seconds, avoiding submillisecond truncation.

### date.epoch-2106-before

Epoch conversion boundary: 2106-before

Convert the explicit UTC instant to the exact epoch-millisecond count without wrapping or clamping. The fixture targets a storage-width boundary; passing does not establish compatibility with OS time_t, native addons, databases, or wire formats.

- [standard] https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range — ECMA-262 2024 section 21.4.1.1 Time Values and Time Range (accessed 2026-12-10): Time values count integer milliseconds from 1970-01-01T00:00:00Z, ignore leap seconds, and range from -8640000000000000 to 8640000000000000.
- [official] https://man7.org/linux/man-pages/man2/time.2.html — DESCRIPTION and ERRORS (EOVERFLOW) (accessed 2026-12-10): time() counts epoch seconds. A 32-bit time_t ABI overflows at 2038-01-19 03:14:08 UTC even when running on a 64-bit kernel; this is an ABI boundary, not an inherent limit of epoch counting.
- [official] https://tc39.es/proposal-temporal/docs/instant.html — Constructor; epochMilliseconds property (accessed 2026-12-10): Temporal.Instant supports 100 million days on either side of the epoch and exposes integer epoch milliseconds. These fixtures use exact whole seconds, avoiding submillisecond truncation.

### date.epoch-2106-at

Epoch conversion boundary: 2106-at

Convert the explicit UTC instant to the exact epoch-millisecond count without wrapping or clamping. The fixture targets a storage-width boundary; passing does not establish compatibility with OS time_t, native addons, databases, or wire formats.

- [standard] https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range — ECMA-262 2024 section 21.4.1.1 Time Values and Time Range (accessed 2026-12-10): Time values count integer milliseconds from 1970-01-01T00:00:00Z, ignore leap seconds, and range from -8640000000000000 to 8640000000000000.
- [official] https://man7.org/linux/man-pages/man2/time.2.html — DESCRIPTION and ERRORS (EOVERFLOW) (accessed 2026-12-10): time() counts epoch seconds. A 32-bit time_t ABI overflows at 2038-01-19 03:14:08 UTC even when running on a 64-bit kernel; this is an ABI boundary, not an inherent limit of epoch counting.
- [official] https://tc39.es/proposal-temporal/docs/instant.html — Constructor; epochMilliseconds property (accessed 2026-12-10): Temporal.Instant supports 100 million days on either side of the epoch and exposes integer epoch milliseconds. These fixtures use exact whole seconds, avoiding submillisecond truncation.

### date.epoch-2106-after

Epoch conversion boundary: 2106-after

Convert the explicit UTC instant to the exact epoch-millisecond count without wrapping or clamping. The fixture targets a storage-width boundary; passing does not establish compatibility with OS time_t, native addons, databases, or wire formats.

- [standard] https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range — ECMA-262 2024 section 21.4.1.1 Time Values and Time Range (accessed 2026-12-10): Time values count integer milliseconds from 1970-01-01T00:00:00Z, ignore leap seconds, and range from -8640000000000000 to 8640000000000000.
- [official] https://man7.org/linux/man-pages/man2/time.2.html — DESCRIPTION and ERRORS (EOVERFLOW) (accessed 2026-12-10): time() counts epoch seconds. A 32-bit time_t ABI overflows at 2038-01-19 03:14:08 UTC even when running on a 64-bit kernel; this is an ABI boundary, not an inherent limit of epoch counting.
- [official] https://tc39.es/proposal-temporal/docs/instant.html — Constructor; epochMilliseconds property (accessed 2026-12-10): Temporal.Instant supports 100 million days on either side of the epoch and exposes integer epoch milliseconds. These fixtures use exact whole seconds, avoiding submillisecond truncation.

### date.de-spring

Berlin spring calendar-day boundary

2024-03-30T12:00:00+01:00 to 2024-03-31T12:00:00+02:00. The elapsed interval is 23 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [standard] https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084 — Directive 2000/84/EC, Articles 1-3 (accessed 2026-12-10): One-hour summer-time shifts use the last Sundays of March and October.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L568-L569 — tzdb 2024b, europe: Rule EU (accessed 2026-12-10): The 2024 transitions occur March 31 and October 27 at 01:00 UTC.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L1536-L1540 — tzdb 2024b, europe: Zone Europe/Berlin (accessed 2026-12-10): This zone uses the cited rule set during 2024.

### date.de-autumn

Berlin autumn calendar-day boundary

2024-10-26T12:00:00+02:00 to 2024-10-27T12:00:00+01:00. The elapsed interval is 25 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [standard] https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084 — Directive 2000/84/EC, Articles 1-3 (accessed 2026-12-10): One-hour summer-time shifts use the last Sundays of March and October.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L568-L569 — tzdb 2024b, europe: Rule EU (accessed 2026-12-10): The 2024 transitions occur March 31 and October 27 at 01:00 UTC.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L1536-L1540 — tzdb 2024b, europe: Zone Europe/Berlin (accessed 2026-12-10): This zone uses the cited rule set during 2024.

### date.de-spring-elapsed

Berlin elapsed day crosses the spring transition

2024-03-30T12:00:00+01:00 to 2024-03-31T13:00:00+02:00. The elapsed interval is 24 hours. Adding 24 elapsed hours does not preserve the local hour across this transition.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [standard] https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084 — Directive 2000/84/EC, Articles 1-3 (accessed 2026-12-10): One-hour summer-time shifts use the last Sundays of March and October.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L568-L569 — tzdb 2024b, europe: Rule EU (accessed 2026-12-10): The 2024 transitions occur March 31 and October 27 at 01:00 UTC.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L1536-L1540 — tzdb 2024b, europe: Zone Europe/Berlin (accessed 2026-12-10): This zone uses the cited rule set during 2024.

### date.fr-spring

Paris spring calendar-day boundary

2024-03-30T12:00:00+01:00 to 2024-03-31T12:00:00+02:00. The elapsed interval is 23 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [standard] https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084 — Directive 2000/84/EC, Articles 1-3 (accessed 2026-12-10): One-hour summer-time shifts use the last Sundays of March and October.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L568-L569 — tzdb 2024b, europe: Rule EU (accessed 2026-12-10): The 2024 transitions occur March 31 and October 27 at 01:00 UTC.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L1438-L1447 — tzdb 2024b, europe: Zone Europe/Paris (accessed 2026-12-10): This zone uses the cited rule set during 2024.

### date.fr-autumn

Paris autumn calendar-day boundary

2024-10-26T12:00:00+02:00 to 2024-10-27T12:00:00+01:00. The elapsed interval is 25 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [standard] https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084 — Directive 2000/84/EC, Articles 1-3 (accessed 2026-12-10): One-hour summer-time shifts use the last Sundays of March and October.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L568-L569 — tzdb 2024b, europe: Rule EU (accessed 2026-12-10): The 2024 transitions occur March 31 and October 27 at 01:00 UTC.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L1438-L1447 — tzdb 2024b, europe: Zone Europe/Paris (accessed 2026-12-10): This zone uses the cited rule set during 2024.

### date.it-spring

Rome spring calendar-day boundary

2024-03-30T12:00:00+01:00 to 2024-03-31T12:00:00+02:00. The elapsed interval is 23 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [standard] https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084 — Directive 2000/84/EC, Articles 1-3 (accessed 2026-12-10): One-hour summer-time shifts use the last Sundays of March and October.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L568-L569 — tzdb 2024b, europe: Rule EU (accessed 2026-12-10): The 2024 transitions occur March 31 and October 27 at 01:00 UTC.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L1774-L1779 — tzdb 2024b, europe: Zone Europe/Rome (accessed 2026-12-10): This zone uses the cited rule set during 2024.

### date.it-autumn

Rome autumn calendar-day boundary

2024-10-26T12:00:00+02:00 to 2024-10-27T12:00:00+01:00. The elapsed interval is 25 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [standard] https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084 — Directive 2000/84/EC, Articles 1-3 (accessed 2026-12-10): One-hour summer-time shifts use the last Sundays of March and October.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L568-L569 — tzdb 2024b, europe: Rule EU (accessed 2026-12-10): The 2024 transitions occur March 31 and October 27 at 01:00 UTC.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L1774-L1779 — tzdb 2024b, europe: Zone Europe/Rome (accessed 2026-12-10): This zone uses the cited rule set during 2024.

### date.es-spring

Madrid spring calendar-day boundary

2024-03-30T12:00:00+01:00 to 2024-03-31T12:00:00+02:00. The elapsed interval is 23 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [standard] https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084 — Directive 2000/84/EC, Articles 1-3 (accessed 2026-12-10): One-hour summer-time shifts use the last Sundays of March and October.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L568-L569 — tzdb 2024b, europe: Rule EU (accessed 2026-12-10): The 2024 transitions occur March 31 and October 27 at 01:00 UTC.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L3588-L3591 — tzdb 2024b, europe: Zone Europe/Madrid (accessed 2026-12-10): This zone uses the cited rule set during 2024.

### date.es-autumn

Madrid autumn calendar-day boundary

2024-10-26T12:00:00+02:00 to 2024-10-27T12:00:00+01:00. The elapsed interval is 25 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [standard] https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084 — Directive 2000/84/EC, Articles 1-3 (accessed 2026-12-10): One-hour summer-time shifts use the last Sundays of March and October.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L568-L569 — tzdb 2024b, europe: Rule EU (accessed 2026-12-10): The 2024 transitions occur March 31 and October 27 at 01:00 UTC.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L3588-L3591 — tzdb 2024b, europe: Zone Europe/Madrid (accessed 2026-12-10): This zone uses the cited rule set during 2024.

### date.nl-spring

Amsterdam spring calendar-day boundary

2024-03-30T12:00:00+01:00 to 2024-03-31T12:00:00+02:00. The elapsed interval is 23 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [standard] https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084 — Directive 2000/84/EC, Articles 1-3 (accessed 2026-12-10): One-hour summer-time shifts use the last Sundays of March and October.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L568-L569 — tzdb 2024b, europe: Rule EU (accessed 2026-12-10): The 2024 transitions occur March 31 and October 27 at 01:00 UTC.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L944-L952 — tzdb 2024b, europe: Zone Europe/Brussels (accessed 2026-12-10): This zone uses the cited rule set during 2024.
- [official] https://github.com/eggert/tz/blob/2024b/backward#L228 — tzdb 2024b, backward: Link Europe/Brussels Europe/Amsterdam (accessed 2026-12-10): The distribution links Amsterdam to Brussels for post-1970 rules.

### date.nl-autumn

Amsterdam autumn calendar-day boundary

2024-10-26T12:00:00+02:00 to 2024-10-27T12:00:00+01:00. The elapsed interval is 25 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [standard] https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084 — Directive 2000/84/EC, Articles 1-3 (accessed 2026-12-10): One-hour summer-time shifts use the last Sundays of March and October.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L568-L569 — tzdb 2024b, europe: Rule EU (accessed 2026-12-10): The 2024 transitions occur March 31 and October 27 at 01:00 UTC.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L944-L952 — tzdb 2024b, europe: Zone Europe/Brussels (accessed 2026-12-10): This zone uses the cited rule set during 2024.
- [official] https://github.com/eggert/tz/blob/2024b/backward#L228 — tzdb 2024b, backward: Link Europe/Brussels Europe/Amsterdam (accessed 2026-12-10): The distribution links Amsterdam to Brussels for post-1970 rules.

### date.ie-spring

Dublin spring calendar-day boundary

2024-03-30T12:00:00+00:00 to 2024-03-31T12:00:00+01:00. The elapsed interval is 23 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [standard] https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084 — Directive 2000/84/EC, Articles 1-3 (accessed 2026-12-10): One-hour summer-time shifts use the last Sundays of March and October.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L526-L547 — tzdb 2024b, europe: Rule Eire and Zone Europe/Dublin (accessed 2026-12-10): Winter uses a negative saving relative to the one-hour base offset; total offsets still change by one hour.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L526-L547 — tzdb 2024b, europe: Zone Europe/Dublin (accessed 2026-12-10): This zone uses the cited rule set during 2024.

### date.ie-autumn

Dublin autumn calendar-day boundary

2024-10-26T12:00:00+01:00 to 2024-10-27T12:00:00+00:00. The elapsed interval is 25 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [standard] https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084 — Directive 2000/84/EC, Articles 1-3 (accessed 2026-12-10): One-hour summer-time shifts use the last Sundays of March and October.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L526-L547 — tzdb 2024b, europe: Rule Eire and Zone Europe/Dublin (accessed 2026-12-10): Winter uses a negative saving relative to the one-hour base offset; total offsets still change by one hour.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L526-L547 — tzdb 2024b, europe: Zone Europe/Dublin (accessed 2026-12-10): This zone uses the cited rule set during 2024.

### date.es-canary-spring

Canary Islands use a different zone from Madrid

2024-03-30T12:00:00+00:00 to 2024-03-31T12:00:00+01:00. The elapsed interval is 23 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [standard] https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084 — Directive 2000/84/EC, Articles 1-3 (accessed 2026-12-10): One-hour summer-time shifts use the last Sundays of March and October.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L568-L569 — tzdb 2024b, europe: Rule EU (accessed 2026-12-10): The 2024 transitions occur March 31 and October 27 at 01:00 UTC.
- [official] https://github.com/eggert/tz/blob/2024b/europe#L3601-L3605 — tzdb 2024b, europe: Zone Atlantic/Canary (accessed 2026-12-10): The Canary zone has base offset zero and follows EU saving rules in 2024.

### date.ca-toronto-spring

Toronto spring boundary

2024-03-09T12:00:00-05:00 to 2024-03-10T12:00:00-04:00. The elapsed interval is 23 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/northamerica#L1378-L1379 — tzdb 2024b, northamerica: Rule Canada, from 2007 (accessed 2026-12-10): For 2024, transition dates are March 10 and November 3 with one-hour changes.
- [official] https://github.com/eggert/tz/blob/2024b/northamerica#L1712-L1717 — tzdb 2024b, northamerica: Zone America/Toronto (accessed 2026-12-10): The zone selects Canada rules for 2024; its standard offset is -05:00.

### date.ca-toronto-autumn

Toronto autumn boundary

2024-11-02T12:00:00-04:00 to 2024-11-03T12:00:00-05:00. The elapsed interval is 25 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/northamerica#L1378-L1379 — tzdb 2024b, northamerica: Rule Canada, from 2007 (accessed 2026-12-10): For 2024, transition dates are March 10 and November 3 with one-hour changes.
- [official] https://github.com/eggert/tz/blob/2024b/northamerica#L1712-L1717 — tzdb 2024b, northamerica: Zone America/Toronto (accessed 2026-12-10): The zone selects Canada rules for 2024; its standard offset is -05:00.

### date.ca-toronto-spring-elapsed

Toronto elapsed day differs from a calendar day

2024-03-09T12:00:00-05:00 to 2024-03-10T13:00:00-04:00. The elapsed interval is 24 hours. Adding 24 elapsed hours does not preserve the local hour across this transition.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/northamerica#L1378-L1379 — tzdb 2024b, northamerica: Rule Canada, from 2007 (accessed 2026-12-10): For 2024, transition dates are March 10 and November 3 with one-hour changes.
- [official] https://github.com/eggert/tz/blob/2024b/northamerica#L1712-L1717 — tzdb 2024b, northamerica: Zone America/Toronto (accessed 2026-12-10): The zone selects Canada rules for 2024; its standard offset is -05:00.

### date.ca-st-johns-spring

St Johns spring boundary

2024-03-09T12:00:00-03:30 to 2024-03-10T12:00:00-02:30. The elapsed interval is 23 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/northamerica#L1378-L1379 — tzdb 2024b, northamerica: Rule Canada, from 2007 (accessed 2026-12-10): For 2024, transition dates are March 10 and November 3 with one-hour changes.
- [official] https://github.com/eggert/tz/blob/2024b/northamerica#L1442-L1449 — tzdb 2024b, northamerica: Zone America/St_Johns (accessed 2026-12-10): The zone selects Canada rules for 2024; its standard offset is -03:30, not an integer number of hours.

### date.ca-st-johns-autumn

St Johns autumn boundary

2024-11-02T12:00:00-02:30 to 2024-11-03T12:00:00-03:30. The elapsed interval is 25 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/northamerica#L1378-L1379 — tzdb 2024b, northamerica: Rule Canada, from 2007 (accessed 2026-12-10): For 2024, transition dates are March 10 and November 3 with one-hour changes.
- [official] https://github.com/eggert/tz/blob/2024b/northamerica#L1442-L1449 — tzdb 2024b, northamerica: Zone America/St_Johns (accessed 2026-12-10): The zone selects Canada rules for 2024; its standard offset is -03:30, not an integer number of hours.

### date.ca-regina-no-dst

Regina does not follow Toronto spring rules

2024-03-09T12:00:00-06:00 to 2024-03-10T12:00:00-06:00. The elapsed interval is 24 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/northamerica#L1858-L1860 — tzdb 2024b, northamerica: Zone America/Regina (accessed 2026-12-10): Regina has fixed UTC-06:00 from 1960 in this pinned dataset.

### date.us-phoenix-no-dst

Phoenix does not follow New York spring rules

2024-03-09T12:00:00-07:00 to 2024-03-10T12:00:00-07:00. The elapsed interval is 24 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/northamerica#L810-L816 — tzdb 2024b, northamerica: Zone America/Phoenix (accessed 2026-12-10): The final zone era uses fixed UTC-07:00 without saving rules.

### date.cn-historical-spring

Shanghai historical daylight-saving boundary

1987-04-11T12:00:00+08:00 to 1987-04-12T12:00:00+09:00. The elapsed interval is 23 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L448-L450 — tzdb 2024b, asia: historical saving rules for Asia/Shanghai (accessed 2026-12-10): The cited historical rules advance and reverse the offset by one hour.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L653-L655 — tzdb 2024b, asia: Zone Asia/Shanghai (accessed 2026-12-10): The zone selects the cited historical rule set with a base offset of UTC+08:00.
- [official] https://www.beijing.gov.cn/zhengce/zfwj/zfwj/bgtwj/201905/t20190523_73193.html — 1987 notice number 36, first paragraph (accessed 2026-12-10): The historical notice specifies one-hour advances on April 12 and reversals on September 13, 1987; it is not current law.

### date.cn-historical-autumn

Shanghai historical daylight-saving boundary

1987-09-12T12:00:00+09:00 to 1987-09-13T12:00:00+08:00. The elapsed interval is 25 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L448-L450 — tzdb 2024b, asia: historical saving rules for Asia/Shanghai (accessed 2026-12-10): The cited historical rules advance and reverse the offset by one hour.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L653-L655 — tzdb 2024b, asia: Zone Asia/Shanghai (accessed 2026-12-10): The zone selects the cited historical rule set with a base offset of UTC+08:00.
- [official] https://www.beijing.gov.cn/zhengce/zfwj/zfwj/bgtwj/201905/t20190523_73193.html — 1987 notice number 36, first paragraph (accessed 2026-12-10): The historical notice specifies one-hour advances on April 12 and reversals on September 13, 1987; it is not current law.

### date.cn-year-boundary

Shanghai 2024 year boundary without DST

2024-12-31T12:00:00+08:00 to 2025-01-01T12:00:00+08:00. The elapsed interval is 24 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L448-L450 — tzdb 2024b, asia: historical saving rules for Asia/Shanghai (accessed 2026-12-10): The listed saving rules end before 2024.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L653-L655 — tzdb 2024b, asia: Zone Asia/Shanghai (accessed 2026-12-10): The final zone era has base offset UTC+08:00 and no active 2024 saving rule.

### date.hk-historical-spring

Hong Kong historical daylight-saving boundary

1979-05-12T12:00:00+08:00 to 1979-05-13T12:00:00+09:00. The elapsed interval is 23 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L844-L845 — tzdb 2024b, asia: historical saving rules for Asia/Hong_Kong (accessed 2026-12-10): The cited historical rules advance and reverse the offset by one hour.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L848-L853 — tzdb 2024b, asia: Zone Asia/Hong_Kong (accessed 2026-12-10): The zone selects the cited historical rule set with a base offset of UTC+08:00.
- [official] https://www.hko.gov.hk/en/gts/time/Summertime.htm — Hong Kong Summer Time, 1979 and 1980-to-present rows (accessed 2026-12-10): The official table lists May 13 to October 21 for 1979 and no summer time from 1980; the shift is one hour.

### date.hk-historical-autumn

Hong Kong historical daylight-saving boundary

1979-10-20T12:00:00+09:00 to 1979-10-21T12:00:00+08:00. The elapsed interval is 25 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L844-L845 — tzdb 2024b, asia: historical saving rules for Asia/Hong_Kong (accessed 2026-12-10): The cited historical rules advance and reverse the offset by one hour.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L848-L853 — tzdb 2024b, asia: Zone Asia/Hong_Kong (accessed 2026-12-10): The zone selects the cited historical rule set with a base offset of UTC+08:00.
- [official] https://www.hko.gov.hk/en/gts/time/Summertime.htm — Hong Kong Summer Time, 1979 and 1980-to-present rows (accessed 2026-12-10): The official table lists May 13 to October 21 for 1979 and no summer time from 1980; the shift is one hour.

### date.hk-year-boundary

Hong Kong 2024 year boundary without DST

2024-12-31T12:00:00+08:00 to 2025-01-01T12:00:00+08:00. The elapsed interval is 24 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L844-L845 — tzdb 2024b, asia: historical saving rules for Asia/Hong_Kong (accessed 2026-12-10): The listed saving rules end before 2024.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L848-L853 — tzdb 2024b, asia: Zone Asia/Hong_Kong (accessed 2026-12-10): The final zone era has base offset UTC+08:00 and no active 2024 saving rule.

### date.tw-historical-spring

Taipei historical daylight-saving boundary

1979-06-30T12:00:00+08:00 to 1979-07-01T12:00:00+09:00. The elapsed interval is 23 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L973-L974 — tzdb 2024b, asia: historical saving rules for Asia/Taipei (accessed 2026-12-10): The cited historical rules advance and reverse the offset by one hour.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L978-L981 — tzdb 2024b, asia: Zone Asia/Taipei (accessed 2026-12-10): The zone selects the cited historical rule set with a base offset of UTC+08:00.
- [official] https://www-ws.gov.taipei/Download.ashx?icon=..pdf&n=5aSP5Luk5pmC6ZaT77yI5pel5YWJ56%2BA57SE5pmC6ZaT77yJ5LiA6Ka96KGoLnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvNDM5L3JlbGZpbGUvNDc1NTcvNzk3MDY5OS81ZWVmNjk5ZC0xYjFlLTQyYTYtODg3Yy1kZGJkZTEwM2NiMGIucGRm — Summer-time history table, printed page 168: 1979 row and explanatory note (accessed 2026-12-10): The 1979 interval is July 1 through September 30, with a one-hour advance and reversal after the interval.

### date.tw-historical-autumn

Taipei historical daylight-saving boundary

1979-09-30T12:00:00+09:00 to 1979-10-01T12:00:00+08:00. The elapsed interval is 25 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L973-L974 — tzdb 2024b, asia: historical saving rules for Asia/Taipei (accessed 2026-12-10): The cited historical rules advance and reverse the offset by one hour.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L978-L981 — tzdb 2024b, asia: Zone Asia/Taipei (accessed 2026-12-10): The zone selects the cited historical rule set with a base offset of UTC+08:00.
- [official] https://www-ws.gov.taipei/Download.ashx?icon=..pdf&n=5aSP5Luk5pmC6ZaT77yI5pel5YWJ56%2BA57SE5pmC6ZaT77yJ5LiA6Ka96KGoLnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvNDM5L3JlbGZpbGUvNDc1NTcvNzk3MDY5OS81ZWVmNjk5ZC0xYjFlLTQyYTYtODg3Yy1kZGJkZTEwM2NiMGIucGRm — Summer-time history table, printed page 168: 1979 row and explanatory note (accessed 2026-12-10): The 1979 interval is July 1 through September 30, with a one-hour advance and reversal after the interval.

### date.tw-year-boundary

Taipei 2024 year boundary without DST

2024-12-31T12:00:00+08:00 to 2025-01-01T12:00:00+08:00. The elapsed interval is 24 hours. This is a calendar-day increment at noon, not an ambiguous local-time parsing test.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy — Project policy (accessed 2026-12-10): Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official] https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add — Temporal.ZonedDateTime.add (accessed 2026-12-10): Date units preserve local calendar time; hour units advance elapsed time.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L973-L974 — tzdb 2024b, asia: historical saving rules for Asia/Taipei (accessed 2026-12-10): The listed saving rules end before 2024.
- [official] https://github.com/eggert/tz/blob/2024b/asia#L978-L981 — tzdb 2024b, asia: Zone Asia/Taipei (accessed 2026-12-10): The final zone era has base offset UTC+08:00 and no active 2024 saving rule.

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

### decimal.add-tenths

Add tenths

Align decimal places and add the signed integer coefficients. No preliminary binary conversion is part of the expected operation.

- [standard] https://speleotrove.com/decimal/daops.html#refadd — Arithmetic operations: add (accessed 2026-12-10): Addition aligns decimal coefficients and adds their signed values before applying the chosen precision. The bounded project inputs fit within the configured 50-digit precision.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.add-seven-tenths

Add seven tenths

Align decimal places and add the signed integer coefficients. No preliminary binary conversion is part of the expected operation.

- [standard] https://speleotrove.com/decimal/daops.html#refadd — Arithmetic operations: add (accessed 2026-12-10): Addition aligns decimal coefficients and adds their signed values before applying the chosen precision. The bounded project inputs fit within the configured 50-digit precision.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.add-negative-tenths

Add negative tenths

Align decimal places and add the signed integer coefficients. No preliminary binary conversion is part of the expected operation.

- [standard] https://speleotrove.com/decimal/daops.html#refadd — Arithmetic operations: add (accessed 2026-12-10): Addition aligns decimal coefficients and adds their signed values before applying the chosen precision. The bounded project inputs fit within the configured 50-digit precision.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.add-integer-successor

Add integer successor

Align decimal places and add the signed integer coefficients. No preliminary binary conversion is part of the expected operation.

- [standard] https://speleotrove.com/decimal/daops.html#refadd — Arithmetic operations: add (accessed 2026-12-10): Addition aligns decimal coefficients and adds their signed values before applying the chosen precision. The bounded project inputs fit within the configured 50-digit precision.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.add-integer-cancellation

Add integer cancellation

Align decimal places and add the signed integer coefficients. No preliminary binary conversion is part of the expected operation.

- [standard] https://speleotrove.com/decimal/daops.html#refadd — Arithmetic operations: add (accessed 2026-12-10): Addition aligns decimal coefficients and adds their signed values before applying the chosen precision. The bounded project inputs fit within the configured 50-digit precision.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.add-trailing-zeroes

Add trailing zeroes

Align decimal places and add the signed integer coefficients. No preliminary binary conversion is part of the expected operation.

- [standard] https://speleotrove.com/decimal/daops.html#refadd — Arithmetic operations: add (accessed 2026-12-10): Addition aligns decimal coefficients and adds their signed values before applying the chosen precision. The bounded project inputs fit within the configured 50-digit precision.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.round-positive-1005

Round positive 1005

Round the exact decimal text to 2 fractional places with half-up. The decimal input is not first approximated by a binary64 value.

- [standard] https://speleotrove.com/decimal/damodel.html — Arithmetic context: rounding algorithms (accessed 2026-12-10): The model distinguishes nearest with ties away from zero, nearest with ties to even, and truncation toward zero. A product must select a mode explicitly.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.round-positive-2675

Round positive 2675

Round the exact decimal text to 2 fractional places with half-up. The decimal input is not first approximated by a binary64 value.

- [standard] https://speleotrove.com/decimal/damodel.html — Arithmetic context: rounding algorithms (accessed 2026-12-10): The model distinguishes nearest with ties away from zero, nearest with ties to even, and truncation toward zero. A product must select a mode explicitly.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.round-negative-1005

Round negative 1005

Round the exact decimal text to 2 fractional places with half-up. The decimal input is not first approximated by a binary64 value.

- [standard] https://speleotrove.com/decimal/damodel.html — Arithmetic context: rounding algorithms (accessed 2026-12-10): The model distinguishes nearest with ties away from zero, nearest with ties to even, and truncation toward zero. A product must select a mode explicitly.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.round-negative-2675

Round negative 2675

Round the exact decimal text to 2 fractional places with half-up. The decimal input is not first approximated by a binary64 value.

- [standard] https://speleotrove.com/decimal/damodel.html — Arithmetic context: rounding algorithms (accessed 2026-12-10): The model distinguishes nearest with ties away from zero, nearest with ties to even, and truncation toward zero. A product must select a mode explicitly.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.round-positive-half-up

Round positive half up

Round the exact decimal text to 0 fractional places with half-up. The decimal input is not first approximated by a binary64 value.

- [standard] https://speleotrove.com/decimal/damodel.html — Arithmetic context: rounding algorithms (accessed 2026-12-10): The model distinguishes nearest with ties away from zero, nearest with ties to even, and truncation toward zero. A product must select a mode explicitly.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.round-negative-half-up

Round negative half up

Round the exact decimal text to 0 fractional places with half-up. The decimal input is not first approximated by a binary64 value.

- [standard] https://speleotrove.com/decimal/damodel.html — Arithmetic context: rounding algorithms (accessed 2026-12-10): The model distinguishes nearest with ties away from zero, nearest with ties to even, and truncation toward zero. A product must select a mode explicitly.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.round-even-lower

Round even lower

Round the exact decimal text to 0 fractional places with half-even. The decimal input is not first approximated by a binary64 value.

- [standard] https://speleotrove.com/decimal/damodel.html — Arithmetic context: rounding algorithms (accessed 2026-12-10): The model distinguishes nearest with ties away from zero, nearest with ties to even, and truncation toward zero. A product must select a mode explicitly.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.round-even-upper

Round even upper

Round the exact decimal text to 0 fractional places with half-even. The decimal input is not first approximated by a binary64 value.

- [standard] https://speleotrove.com/decimal/damodel.html — Arithmetic context: rounding algorithms (accessed 2026-12-10): The model distinguishes nearest with ties away from zero, nearest with ties to even, and truncation toward zero. A product must select a mode explicitly.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.round-negative-even-lower

Round negative even lower

Round the exact decimal text to 0 fractional places with half-even. The decimal input is not first approximated by a binary64 value.

- [standard] https://speleotrove.com/decimal/damodel.html — Arithmetic context: rounding algorithms (accessed 2026-12-10): The model distinguishes nearest with ties away from zero, nearest with ties to even, and truncation toward zero. A product must select a mode explicitly.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.round-negative-even-upper

Round negative even upper

Round the exact decimal text to 0 fractional places with half-even. The decimal input is not first approximated by a binary64 value.

- [standard] https://speleotrove.com/decimal/damodel.html — Arithmetic context: rounding algorithms (accessed 2026-12-10): The model distinguishes nearest with ties away from zero, nearest with ties to even, and truncation toward zero. A product must select a mode explicitly.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.round-positive-truncate

Round positive truncate

Round the exact decimal text to 2 fractional places with down. The decimal input is not first approximated by a binary64 value.

- [standard] https://speleotrove.com/decimal/damodel.html — Arithmetic context: rounding algorithms (accessed 2026-12-10): The model distinguishes nearest with ties away from zero, nearest with ties to even, and truncation toward zero. A product must select a mode explicitly.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### decimal.round-negative-truncate

Round negative truncate

Round the exact decimal text to 2 fractional places with down. The decimal input is not first approximated by a binary64 value.

- [standard] https://speleotrove.com/decimal/damodel.html — Arithmetic context: rounding algorithms (accessed 2026-12-10): The model distinguishes nearest with ties away from zero, nearest with ties to even, and truncation toward zero. A product must select a mode explicitly.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md — Bounded decimal arithmetic profile (accessed 2026-12-10): Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.

### email.quoted-escaped-quote

Email syntax: quoted-escaped-quote

An escaped double quote is permitted inside a quoted local-part.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Quoted-string, QcontentSMTP, qtextSMTP and quoted-pairSMTP (accessed 2026-12-10): Quoted local-parts permit printable ASCII and space; double quotes and backslashes need escaping. ASCII controls are excluded, including after a backslash.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.quoted-escaped-backslash

Email syntax: quoted-escaped-backslash

An escaped backslash is permitted inside a quoted local-part.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Quoted-string, QcontentSMTP, qtextSMTP and quoted-pairSMTP (accessed 2026-12-10): Quoted local-parts permit printable ASCII and space; double quotes and backslashes need escaping. ASCII controls are excluded, including after a backslash.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.quoted-escaped-space

Email syntax: quoted-escaped-space

The quoted-pair production allows backslash followed by ASCII space.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Quoted-string, QcontentSMTP, qtextSMTP and quoted-pairSMTP (accessed 2026-12-10): Quoted local-parts permit printable ASCII and space; double quotes and backslashes need escaping. ASCII controls are excluded, including after a backslash.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.quoted-at-sign

Email syntax: quoted-at-sign

An at sign inside the quoted local-part is content, not the mailbox separator.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Quoted-string, QcontentSMTP, qtextSMTP and quoted-pairSMTP (accessed 2026-12-10): Quoted local-parts permit printable ASCII and space; double quotes and backslashes need escaping. ASCII controls are excluded, including after a backslash.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.quoted-tab

Email syntax: quoted-tab

A literal tab is ASCII control 9 and is not permitted by SMTP quoted-string syntax.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Quoted-string, QcontentSMTP, qtextSMTP and quoted-pairSMTP (accessed 2026-12-10): Quoted local-parts permit printable ASCII and space; double quotes and backslashes need escaping. ASCII controls are excluded, including after a backslash.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.quoted-crlf

Email syntax: quoted-crlf

CR and LF are excluded controls; mail-header folding is not SMTP mailbox syntax.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Quoted-string, QcontentSMTP, qtextSMTP and quoted-pairSMTP (accessed 2026-12-10): Quoted local-parts permit printable ASCII and space; double quotes and backslashes need escaping. ASCII controls are excluded, including after a backslash.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.quoted-escaped-tab

Email syntax: quoted-escaped-tab

Backslash does not make a tab permissible: quoted-pairSMTP only permits the following character in ASCII 32 through 126.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Quoted-string, QcontentSMTP, qtextSMTP and quoted-pairSMTP (accessed 2026-12-10): Quoted local-parts permit printable ASCII and space; double quotes and backslashes need escaping. ASCII controls are excluded, including after a backslash.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.domain-internal-hyphen

Email syntax: domain-internal-hyphen

A hyphen between letters is permitted within a domain label.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Domain, sub-domain, Let-dig and Ldh-str (accessed 2026-12-10): Every label is nonempty and starts and ends with a letter or digit. A hyphen is permitted inside a label.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.domain-trailing-hyphen

Email syntax: domain-trailing-hyphen

A domain label cannot end in a hyphen.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Domain, sub-domain, Let-dig and Ldh-str (accessed 2026-12-10): Every label is nonempty and starts and ends with a letter or digit. A hyphen is permitted inside a label.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.domain-leading-digit

Email syntax: domain-leading-digit

A digit is permitted at the beginning of an SMTP domain label.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Domain, sub-domain, Let-dig and Ldh-str (accessed 2026-12-10): Every label is nonempty and starts and ends with a letter or digit. A hyphen is permitted inside a label.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.domain-empty-label

Email syntax: domain-empty-label

Adjacent domain dots create an empty label, which the Domain production does not permit.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Domain, sub-domain, Let-dig and Ldh-str (accessed 2026-12-10): Every label is nonempty and starts and ends with a letter or digit. A hyphen is permitted inside a label.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.empty-input

Email syntax: empty-input

An empty field is not a Mailbox. Optional-field acceptance is a separate application policy.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions (accessed 2026-12-10): SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.simple

Email syntax: simple

A conventional mailbox matches the selected syntax.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions (accessed 2026-12-10): SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.plus-tag

Email syntax: plus-tag

Plus is allowed in an atom. Acceptance does not mean every provider treats it as an alias.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions (accessed 2026-12-10): SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard] https://www.rfc-editor.org/rfc/rfc5322.html#section-3.2.3 — RFC 5322 section 3.2.3 atext (accessed 2026-12-10): The atext production includes plus, caret and underscore, among other ASCII punctuation.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.special-atom

Email syntax: special-atom

Caret and underscore are atext characters, even when a practical form regex excludes them.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions (accessed 2026-12-10): SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard] https://www.rfc-editor.org/rfc/rfc5322.html#section-3.2.3 — RFC 5322 section 3.2.3 atext (accessed 2026-12-10): The atext production includes plus, caret and underscore, among other ASCII punctuation.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.quoted-space

Email syntax: quoted-space

A space is permitted inside the quoted local-part under this SMTP grammar.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions (accessed 2026-12-10): SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.quoted-leading-dot

Email syntax: quoted-leading-dot

A leading dot inside a quoted local-part is not an empty atom in a dot-string.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions (accessed 2026-12-10): SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.local-64

Email syntax: local-64

The ASCII local-part is exactly 64 octets.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.1 — RFC 5321 section 4.5.3.1.1 Local-part (accessed 2026-12-10): The SMTP local-part limit is 64 octets. These fixtures use ASCII, so octets equal character count.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.local-65

Email syntax: local-65

The ASCII local-part exceeds the 64-octet boundary by one.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.1 — RFC 5321 section 4.5.3.1.1 Local-part (accessed 2026-12-10): The SMTP local-part limit is 64 octets. These fixtures use ASCII, so octets equal character count.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.leading-dot

Email syntax: leading-dot

An unquoted dot-string cannot begin with an empty atom.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions (accessed 2026-12-10): SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.trailing-dot

Email syntax: trailing-dot

An unquoted dot-string cannot end with an empty atom.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions (accessed 2026-12-10): SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.consecutive-dots

Email syntax: consecutive-dots

Consecutive unquoted dots leave an empty atom.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions (accessed 2026-12-10): SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.empty-local

Email syntax: empty-local

An absent local-part does not satisfy the Mailbox production.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions (accessed 2026-12-10): SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.domain-label-63

Email syntax: domain-label-63

The first ASCII domain label is exactly 63 octets.

- [standard] https://www.rfc-editor.org/rfc/rfc1035.html#section-2.3.4 — RFC 1035 sections 2.3.4 and 3.1 DNS labels (accessed 2026-12-10): An individual DNS label has at most 63 octets. These fixtures use ASCII labels beneath the reserved example.com domain.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.domain-label-64

Email syntax: domain-label-64

The first ASCII domain label exceeds the 63-octet limit by one.

- [standard] https://www.rfc-editor.org/rfc/rfc1035.html#section-2.3.4 — RFC 1035 sections 2.3.4 and 3.1 DNS labels (accessed 2026-12-10): An individual DNS label has at most 63 octets. These fixtures use ASCII labels beneath the reserved example.com domain.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.mailbox-254

Email syntax: mailbox-254

The 254-octet mailbox plus two angle brackets fits the 256-octet non-source-routed path limit. Every label is within 63 octets.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.3 — RFC 5321 sections 4.1.2 Path and 4.5.3.1.3 Path limit (accessed 2026-12-10): A path is at most 256 octets including punctuation. The selected non-source-routed mailbox leaves 254 octets after its enclosing angle brackets.
- [standard] https://www.rfc-editor.org/rfc/rfc1035.html#section-2.3.4 — RFC 1035 sections 2.3.4 and 3.1 DNS labels (accessed 2026-12-10): An individual DNS label has at most 63 octets. These fixtures use ASCII labels beneath the reserved example.com domain.
- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.1 — RFC 5321 section 4.5.3.1.1 Local-part (accessed 2026-12-10): The SMTP local-part limit is 64 octets. These fixtures use ASCII, so octets equal character count.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.mailbox-255

Email syntax: mailbox-255

The 255-octet mailbox plus two angle brackets exceeds this SMTP path limit, although local-part and label lengths separately fit.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.3 — RFC 5321 sections 4.1.2 Path and 4.5.3.1.3 Path limit (accessed 2026-12-10): A path is at most 256 octets including punctuation. The selected non-source-routed mailbox leaves 254 octets after its enclosing angle brackets.
- [standard] https://www.rfc-editor.org/rfc/rfc1035.html#section-2.3.4 — RFC 1035 sections 2.3.4 and 3.1 DNS labels (accessed 2026-12-10): An individual DNS label has at most 63 octets. These fixtures use ASCII labels beneath the reserved example.com domain.
- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.1 — RFC 5321 section 4.5.3.1.1 Local-part (accessed 2026-12-10): The SMTP local-part limit is 64 octets. These fixtures use ASCII, so octets equal character count.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.non-ascii-local

Email syntax: non-ascii-local

The profile excludes SMTPUTF8. Rejection here does not mean an internationalized mailbox is universally invalid.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/email.md — ASCII SMTP mailbox profile (accessed 2026-12-10): This profile checks an ASCII mailbox with a DNS-name domain. It excludes display names, comments, address literals and SMTPUTF8 without asserting that other email profiles are invalid.
- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions (accessed 2026-12-10): SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.domain-leading-hyphen

Email syntax: domain-leading-hyphen

The first domain label starts with a hyphen rather than a letter or digit.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions (accessed 2026-12-10): SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### email.domain-underscore

Email syntax: domain-underscore

The SMTP Domain production excludes underscore within hostname labels.

- [standard] https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2 — RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions (accessed 2026-12-10): SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard] https://www.rfc-editor.org/rfc/rfc2606.html#section-3 — RFC 2606 section 3 Reserved Example Second Level Domain Names (accessed 2026-12-10): example.com is reserved for documentation examples. No mailbox existence or deliverability is asserted.

### identifier.lei-official-example

LEI: official example

The GLEIF identifier has the selected raw shape and expected check digits.

- [official] https://www.leiroc.org/lei.htm — The LEI: code structure, characters 1-20 (accessed 2026-12-10): The selected ROC allocation shape has reserved 00 at positions 5-6 and two MOD 97-10 check digits. This profile does not cover legacy assignments with another shape.
- [official] https://www.consumerfinance.gov/rules-policy/regulations/1003/2026-01-07/c/ — Generating a Check Digit, steps 1-5 and Table I (accessed 2026-12-10): This official reproduction of ISO/IEC 7064 MOD 97-10 maps A-Z to 10-35, appends 00, and subtracts the modulo-97 remainder from 98. It explains the arithmetic, not which LEI prefixes are assigned.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.
- [official] https://api.gleif.org/api/v1/lei-records/506700GE1G29325QX363 — data.attributes.lei (accessed 2026-12-10): GLEIF API supplies its own LEI 506700GE1G29325QX363. The fixture reuses only the identifier; no current registry-status expectation is evaluated.

### identifier.lei-altered-check

LEI: altered check

Changing one check digit no longer agrees with MOD 97-10.

- [official] https://www.leiroc.org/lei.htm — The LEI: code structure, characters 1-20 (accessed 2026-12-10): The selected ROC allocation shape has reserved 00 at positions 5-6 and two MOD 97-10 check digits. This profile does not cover legacy assignments with another shape.
- [official] https://www.consumerfinance.gov/rules-policy/regulations/1003/2026-01-07/c/ — Generating a Check Digit, steps 1-5 and Table I (accessed 2026-12-10): This official reproduction of ISO/IEC 7064 MOD 97-10 maps A-Z to 10-35, appends 00, and subtracts the modulo-97 remainder from 98. It explains the arithmetic, not which LEI prefixes are assigned.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.lei-short

LEI: short

Nineteen characters cannot satisfy the selected 20-character shape.

- [official] https://www.leiroc.org/lei.htm — The LEI: code structure, characters 1-20 (accessed 2026-12-10): The selected ROC allocation shape has reserved 00 at positions 5-6 and two MOD 97-10 check digits. This profile does not cover legacy assignments with another shape.
- [official] https://www.consumerfinance.gov/rules-policy/regulations/1003/2026-01-07/c/ — Generating a Check Digit, steps 1-5 and Table I (accessed 2026-12-10): This official reproduction of ISO/IEC 7064 MOD 97-10 maps A-Z to 10-35, appends 00, and subtracts the modulo-97 remainder from 98. It explains the arithmetic, not which LEI prefixes are assigned.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.lei-long

LEI: long

Twenty-one characters cannot satisfy the selected 20-character shape.

- [official] https://www.leiroc.org/lei.htm — The LEI: code structure, characters 1-20 (accessed 2026-12-10): The selected ROC allocation shape has reserved 00 at positions 5-6 and two MOD 97-10 check digits. This profile does not cover legacy assignments with another shape.
- [official] https://www.consumerfinance.gov/rules-policy/regulations/1003/2026-01-07/c/ — Generating a Check Digit, steps 1-5 and Table I (accessed 2026-12-10): This official reproduction of ISO/IEC 7064 MOD 97-10 maps A-Z to 10-35, appends 00, and subtracts the modulo-97 remainder from 98. It explains the arithmetic, not which LEI prefixes are assigned.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.lei-lowercase

LEI: lowercase

The raw-input policy requires uppercase ASCII; automatic case conversion is a different input policy.

- [official] https://www.leiroc.org/lei.htm — The LEI: code structure, characters 1-20 (accessed 2026-12-10): The selected ROC allocation shape has reserved 00 at positions 5-6 and two MOD 97-10 check digits. This profile does not cover legacy assignments with another shape.
- [official] https://www.consumerfinance.gov/rules-policy/regulations/1003/2026-01-07/c/ — Generating a Check Digit, steps 1-5 and Table I (accessed 2026-12-10): This official reproduction of ISO/IEC 7064 MOD 97-10 maps A-Z to 10-35, appends 00, and subtracts the modulo-97 remainder from 98. It explains the arithmetic, not which LEI prefixes are assigned.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.lei-padded

LEI: padded

Surrounding spaces fail the exact raw-input contract even when a library trims them.

- [official] https://www.leiroc.org/lei.htm — The LEI: code structure, characters 1-20 (accessed 2026-12-10): The selected ROC allocation shape has reserved 00 at positions 5-6 and two MOD 97-10 check digits. This profile does not cover legacy assignments with another shape.
- [official] https://www.consumerfinance.gov/rules-policy/regulations/1003/2026-01-07/c/ — Generating a Check Digit, steps 1-5 and Table I (accessed 2026-12-10): This official reproduction of ISO/IEC 7064 MOD 97-10 maps A-Z to 10-35, appends 00, and subtracts the modulo-97 remainder from 98. It explains the arithmetic, not which LEI prefixes are assigned.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.lei-reserved-position

LEI: reserved position

The checksum was recomputed, but position 6 is 1 instead of the reserved 0 required by this ROC allocation profile.

- [official] https://www.leiroc.org/lei.htm — The LEI: code structure, characters 1-20 (accessed 2026-12-10): The selected ROC allocation shape has reserved 00 at positions 5-6 and two MOD 97-10 check digits. This profile does not cover legacy assignments with another shape.
- [official] https://www.consumerfinance.gov/rules-policy/regulations/1003/2026-01-07/c/ — Generating a Check Digit, steps 1-5 and Table I (accessed 2026-12-10): This official reproduction of ISO/IEC 7064 MOD 97-10 maps A-Z to 10-35, appends 00, and subtracts the modulo-97 remainder from 98. It explains the arithmetic, not which LEI prefixes are assigned.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.lei-check-99

LEI: check 99

The generated check digits are 02, not 99. Adding 97 leaves the full-code remainder unchanged, so a remainder-only verifier misses this noncanonical check pair.

- [official] https://www.leiroc.org/lei.htm — The LEI: code structure, characters 1-20 (accessed 2026-12-10): The selected ROC allocation shape has reserved 00 at positions 5-6 and two MOD 97-10 check digits. This profile does not cover legacy assignments with another shape.
- [official] https://www.consumerfinance.gov/rules-policy/regulations/1003/2026-01-07/c/ — Generating a Check Digit, steps 1-5 and Table I (accessed 2026-12-10): This official reproduction of ISO/IEC 7064 MOD 97-10 maps A-Z to 10-35, appends 00, and subtracts the modulo-97 remainder from 98. It explains the arithmetic, not which LEI prefixes are assigned.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.lei-synthetic-checksum

LEI: synthetic checksum

This synthetic string satisfies shape and arithmetic. No claim is made that its prefix is assigned or any entity exists.

- [official] https://www.leiroc.org/lei.htm — The LEI: code structure, characters 1-20 (accessed 2026-12-10): The selected ROC allocation shape has reserved 00 at positions 5-6 and two MOD 97-10 check digits. This profile does not cover legacy assignments with another shape.
- [official] https://www.consumerfinance.gov/rules-policy/regulations/1003/2026-01-07/c/ — Generating a Check Digit, steps 1-5 and Table I (accessed 2026-12-10): This official reproduction of ISO/IEC 7064 MOD 97-10 maps A-Z to 10-35, appends 00, and subtracts the modulo-97 remainder from 98. It explains the arithmetic, not which LEI prefixes are assigned.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.lei-all-zero

LEI: all zero

Twenty zeroes have check digits 00, not the computed 98.

- [official] https://www.leiroc.org/lei.htm — The LEI: code structure, characters 1-20 (accessed 2026-12-10): The selected ROC allocation shape has reserved 00 at positions 5-6 and two MOD 97-10 check digits. This profile does not cover legacy assignments with another shape.
- [official] https://www.consumerfinance.gov/rules-policy/regulations/1003/2026-01-07/c/ — Generating a Check Digit, steps 1-5 and Table I (accessed 2026-12-10): This official reproduction of ISO/IEC 7064 MOD 97-10 maps A-Z to 10-35, appends 00, and subtracts the modulo-97 remainder from 98. It explains the arithmetic, not which LEI prefixes are assigned.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.jp-official-example

Japanese corporate number: official example

The NTA example gives check digit 8 for base 700110005901.

- [official] https://www.houjin-bangou.nta.go.jp/documents/houjinbangounokousei.pdf — Page 1, check-digit formula and symbol definitions (accessed 2026-12-10): The 13-digit number has a leading check digit and a 12-digit base. Starting at the rightmost base digit, weights alternate 1 and 2; check digit is 9 minus weighted sum modulo 9.
- [official] https://www.houjin-bangou.nta.go.jp/documents/checkdigit.pdf — Page 1, assumed base 700110005901 (accessed 2026-12-10): NTA gives the illustrative base 700110005901 and calculates check digit 8, producing 8700110005901. This is an arithmetic example, not an assertion about a current company.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.jp-altered-check

Japanese corporate number: altered check

The leading digit 7 differs from the independently calculated check digit 8.

- [official] https://www.houjin-bangou.nta.go.jp/documents/houjinbangounokousei.pdf — Page 1, check-digit formula and symbol definitions (accessed 2026-12-10): The 13-digit number has a leading check digit and a 12-digit base. Starting at the rightmost base digit, weights alternate 1 and 2; check digit is 9 minus weighted sum modulo 9.
- [official] https://www.houjin-bangou.nta.go.jp/documents/checkdigit.pdf — Page 1, assumed base 700110005901 (accessed 2026-12-10): NTA gives the illustrative base 700110005901 and calculates check digit 8, producing 8700110005901. This is an arithmetic example, not an assertion about a current company.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.jp-registration-number

Japanese corporate number: registration number

The 12-digit company registration number is not the 13-digit corporate number.

- [official] https://www.houjin-bangou.nta.go.jp/documents/houjinbangounokousei.pdf — Page 1, check-digit formula and symbol definitions (accessed 2026-12-10): The 13-digit number has a leading check digit and a 12-digit base. Starting at the rightmost base digit, weights alternate 1 and 2; check digit is 9 minus weighted sum modulo 9.
- [official] https://www.houjin-bangou.nta.go.jp/documents/checkdigit.pdf — Page 1, assumed base 700110005901 (accessed 2026-12-10): NTA gives the illustrative base 700110005901 and calculates check digit 8, producing 8700110005901. This is an arithmetic example, not an assertion about a current company.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.jp-too-long

Japanese corporate number: too long

An extra leading zero changes the length to 14; digits are not parsed as a number.

- [official] https://www.houjin-bangou.nta.go.jp/documents/houjinbangounokousei.pdf — Page 1, check-digit formula and symbol definitions (accessed 2026-12-10): The 13-digit number has a leading check digit and a 12-digit base. Starting at the rightmost base digit, weights alternate 1 and 2; check digit is 9 minus weighted sum modulo 9.
- [official] https://www.houjin-bangou.nta.go.jp/documents/checkdigit.pdf — Page 1, assumed base 700110005901 (accessed 2026-12-10): NTA gives the illustrative base 700110005901 and calculates check digit 8, producing 8700110005901. This is an arithmetic example, not an assertion about a current company.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.jp-fullwidth

Japanese corporate number: fullwidth

Fullwidth characters are outside the declared raw ASCII input policy.

- [official] https://www.houjin-bangou.nta.go.jp/documents/houjinbangounokousei.pdf — Page 1, check-digit formula and symbol definitions (accessed 2026-12-10): The 13-digit number has a leading check digit and a 12-digit base. Starting at the rightmost base digit, weights alternate 1 and 2; check digit is 9 minus weighted sum modulo 9.
- [official] https://www.houjin-bangou.nta.go.jp/documents/checkdigit.pdf — Page 1, assumed base 700110005901 (accessed 2026-12-10): NTA gives the illustrative base 700110005901 and calculates check digit 8, producing 8700110005901. This is an arithmetic example, not an assertion about a current company.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.jp-whitespace

Japanese corporate number: whitespace

Trailing whitespace is not silently trimmed under the raw-input policy.

- [official] https://www.houjin-bangou.nta.go.jp/documents/houjinbangounokousei.pdf — Page 1, check-digit formula and symbol definitions (accessed 2026-12-10): The 13-digit number has a leading check digit and a 12-digit base. Starting at the rightmost base digit, weights alternate 1 and 2; check digit is 9 minus weighted sum modulo 9.
- [official] https://www.houjin-bangou.nta.go.jp/documents/checkdigit.pdf — Page 1, assumed base 700110005901 (accessed 2026-12-10): NTA gives the illustrative base 700110005901 and calculates check digit 8, producing 8700110005901. This is an arithmetic example, not an assertion about a current company.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.jp-zero-base

Japanese corporate number: zero base

The weighted sum of a zero base is 0, giving check digit 9. This arithmetic-only fixture does not claim an assigned corporate number.

- [official] https://www.houjin-bangou.nta.go.jp/documents/houjinbangounokousei.pdf — Page 1, check-digit formula and symbol definitions (accessed 2026-12-10): The 13-digit number has a leading check digit and a 12-digit base. Starting at the rightmost base digit, weights alternate 1 and 2; check digit is 9 minus weighted sum modulo 9.
- [official] https://www.houjin-bangou.nta.go.jp/documents/checkdigit.pdf — Page 1, assumed base 700110005901 (accessed 2026-12-10): NTA gives the illustrative base 700110005901 and calculates check digit 8, producing 8700110005901. This is an arithmetic example, not an assertion about a current company.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### identifier.jp-all-zero

Japanese corporate number: all zero

Check digit 0 cannot result from 9 minus a remainder in 0..8.

- [official] https://www.houjin-bangou.nta.go.jp/documents/houjinbangounokousei.pdf — Page 1, check-digit formula and symbol definitions (accessed 2026-12-10): The 13-digit number has a leading check digit and a 12-digit base. Starting at the rightmost base digit, weights alternate 1 and 2; check digit is 9 minus weighted sum modulo 9.
- [official] https://www.houjin-bangou.nta.go.jp/documents/checkdigit.pdf — Page 1, assumed base 700110005901 (accessed 2026-12-10): NTA gives the illustrative base 700110005901 and calculates check digit 8, producing 8700110005901. This is an arithmetic example, not an assertion about a current company.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md — Strict offline identifier profile (accessed 2026-12-10): Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.

### json.integer-zero

JSON integer: zero

Zero is a control case.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### json.integer-negative-zero

JSON integer: negative-zero

The contract compares mathematical integer values, so negative zero is rendered as 0.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### json.integer-safe-before

JSON integer: safe-before

Two below 2^53 remains inside the interoperable range.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### json.integer-safe-max

JSON integer: safe-max

2^53 minus one is the positive end of the interoperable range.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### json.integer-two53

JSON integer: two53

2^53 is exactly representable even though not every adjacent integer is.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### json.integer-two53-after

JSON integer: two53-after

The integer immediately above 2^53 requires one more bit of precision.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### json.integer-two53-plus-two

JSON integer: two53-plus-two

An even integer above the safe range can still be exactly representable.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### json.integer-negative-safe-min

JSON integer: negative-safe-min

The negative end of the interoperable range remains exact.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### json.integer-negative-two53

JSON integer: negative-two53

Negative 2^53 is exactly representable.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### json.integer-negative-two53-after

JSON integer: negative-two53-after

The negative odd integer just beyond -2^53 exposes rounding.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### json.integer-int64-max

JSON integer: int64-max

2^63 minus one is a common signed 64-bit maximum that cannot fit exactly in binary64.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### json.integer-two63

JSON integer: two63

The power of two 2^63 is exactly representable; exact rendering avoids shortest-decimal notation differences.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### json.integer-two63-after

JSON integer: two63-after

The integer immediately after 2^63 must remain distinct from 2^63.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### json.integer-negative-two63

JSON integer: negative-two63

Negative 2^63 is an exact representable control case.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### json.integer-negative-two63-after

JSON integer: negative-two63-after

The negative neighbor below -2^63 must remain distinct.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### json.integer-uint64-max

JSON integer: uint64-max

The unsigned 64-bit maximum requires more precision than binary64. These are synthetic values, not real identifiers.

- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-6 — RFC 8259 section 6 Numbers (accessed 2026-12-10): JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md — Exact integer value contract, revision 1 (accessed 2026-12-10): Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.

### name.boundary-ascii-19

String boundary: ascii-19

This synthetic stress input checks the declared string contract only. It is not a claim that control characters or repeated letters form a valid personal name. No trimming, truncation, or normalization is requested.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md — String preservation and nonempty boundary (accessed 2026-12-10): The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 section 6.1.4 The String Type (accessed 2026-12-10): JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.

### name.boundary-ascii-20

String boundary: ascii-20

This synthetic stress input checks the declared string contract only. It is not a claim that control characters or repeated letters form a valid personal name. No trimming, truncation, or normalization is requested.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md — String preservation and nonempty boundary (accessed 2026-12-10): The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 section 6.1.4 The String Type (accessed 2026-12-10): JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.

### name.boundary-ascii-21

String boundary: ascii-21

This synthetic stress input checks the declared string contract only. It is not a claim that control characters or repeated letters form a valid personal name. No trimming, truncation, or normalization is requested.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md — String preservation and nonempty boundary (accessed 2026-12-10): The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 section 6.1.4 The String Type (accessed 2026-12-10): JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.

### name.boundary-multibyte-20

String boundary: multibyte-20

This synthetic stress input checks the declared string contract only. It is not a claim that control characters or repeated letters form a valid personal name. No trimming, truncation, or normalization is requested.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md — String preservation and nonempty boundary (accessed 2026-12-10): The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 section 6.1.4 The String Type (accessed 2026-12-10): JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.

### name.boundary-supplementary-10

String boundary: supplementary-10

This synthetic stress input checks the declared string contract only. It is not a claim that control characters or repeated letters form a valid personal name. No trimming, truncation, or normalization is requested.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md — String preservation and nonempty boundary (accessed 2026-12-10): The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 section 6.1.4 The String Type (accessed 2026-12-10): JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.

### name.boundary-combining-20

String boundary: combining-20

This synthetic stress input checks the declared string contract only. It is not a claim that control characters or repeated letters form a valid personal name. No trimming, truncation, or normalization is requested.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md — String preservation and nonempty boundary (accessed 2026-12-10): The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 section 6.1.4 The String Type (accessed 2026-12-10): JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.

### name.boundary-space-only

String boundary: space-only

This synthetic stress input checks the declared string contract only. It is not a claim that control characters or repeated letters form a valid personal name. No trimming, truncation, or normalization is requested.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md — String preservation and nonempty boundary (accessed 2026-12-10): The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 section 6.1.4 The String Type (accessed 2026-12-10): JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.

### name.boundary-empty-nonempty

String boundary: empty-nonempty

This synthetic stress input checks the declared string contract only. It is not a claim that control characters or repeated letters form a valid personal name. No trimming, truncation, or normalization is requested.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md — String preservation and nonempty boundary (accessed 2026-12-10): The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 section 6.1.4 The String Type (accessed 2026-12-10): JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.

### name.boundary-nul-roundtrip

String boundary: nul-roundtrip

This synthetic stress input checks the declared string contract only. It is not a claim that control characters or repeated letters form a valid personal name. No trimming, truncation, or normalization is requested.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md — String preservation and nonempty boundary (accessed 2026-12-10): The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 section 6.1.4 The String Type (accessed 2026-12-10): JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.

### name.boundary-line-break-roundtrip

String boundary: line-break-roundtrip

This synthetic stress input checks the declared string contract only. It is not a claim that control characters or repeated letters form a valid personal name. No trimming, truncation, or normalization is requested.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md — String preservation and nonempty boundary (accessed 2026-12-10): The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 section 6.1.4 The String Type (accessed 2026-12-10): JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.

### name.literal-null-title

Preserve the literal string 'Null'

The input is a string under the preserve-original policy. Keep it distinct from JSON null, an omitted field, and other strings. This synthetic case does not identify a real person.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md — String preservation and nonempty boundary (accessed 2026-12-10): The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 section 6.1.4 The String Type (accessed 2026-12-10): JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.
- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-3 — RFC 8259 sections 3 and 7 (accessed 2026-12-10): JSON string values and the literal null are different value types; quoting changes the represented value.

### name.literal-null-upper

Preserve the literal string 'NULL'

The input is a string under the preserve-original policy. Keep it distinct from JSON null, an omitted field, and other strings. This synthetic case does not identify a real person.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md — String preservation and nonempty boundary (accessed 2026-12-10): The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 section 6.1.4 The String Type (accessed 2026-12-10): JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.
- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-3 — RFC 8259 sections 3 and 7 (accessed 2026-12-10): JSON string values and the literal null are different value types; quoting changes the represented value.

### name.literal-undefined

Preserve the literal string 'undefined'

The input is a string under the preserve-original policy. Keep it distinct from JSON null, an omitted field, and other strings. This synthetic case does not identify a real person.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md — String preservation and nonempty boundary (accessed 2026-12-10): The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 section 6.1.4 The String Type (accessed 2026-12-10): JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.
- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-3 — RFC 8259 sections 3 and 7 (accessed 2026-12-10): JSON string values and the literal null are different value types; quoting changes the represented value.

### name.empty-preserve

Preserve the literal string ''

The input is a string under the preserve-original policy. Keep it distinct from JSON null, an omitted field, and other strings. This synthetic case does not identify a real person.

- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md — String preservation and nonempty boundary (accessed 2026-12-10): The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard] https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type — ECMA-262 section 6.1.4 The String Type (accessed 2026-12-10): JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.
- [standard] https://www.rfc-editor.org/rfc/rfc8259.html#section-3 — RFC 8259 sections 3 and 7 (accessed 2026-12-10): JSON string values and the literal null are different value types; quoting changes the represented value.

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

### phone.ca-fiction-lower

Canada shares +1 with other NANP regions

Use CA context and the inclusive lower fiction-range endpoint. Remove display punctuation and add shared calling code 1.

- [official] https://www.nanpa.com/about — About the North American Numbering Plan, final two paragraphs (accessed 2026-12-10): Shared +1; ten digits; NXX-NXX-XXXX with N=2-9 and X=0-9.
- [official] https://www.cnac.ca/about/faq.htm — What are CO Codes? (accessed 2026-12-10): Defines NXX-NXX-XXXX and uses Canadian area code 613 in its example. N is 2-9; X is 0-9.
- [official] https://www.cnac.ca/other_codes/555/555_line_numbers.htm — 555 Line Numbers Status (accessed 2026-12-10): 555-0100 through 555-0199 remain set aside for television and movie use in Canada.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope — Scope (accessed 2026-12-10): Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

### phone.ca-fiction-upper

The final Canadian fiction-range value stays representable

The inclusive upper endpoint 555-0199 is reserved for fictional use. Preserve its canonical representation; this says nothing about dialability.

- [official] https://www.nanpa.com/about — About the North American Numbering Plan, final two paragraphs (accessed 2026-12-10): Shared +1; ten digits; NXX-NXX-XXXX with N=2-9 and X=0-9.
- [official] https://www.cnac.ca/about/faq.htm — What are CO Codes? (accessed 2026-12-10): Defines NXX-NXX-XXXX and uses Canadian area code 613 in its example. N is 2-9; X is 0-9.
- [official] https://www.cnac.ca/other_codes/555/555_line_numbers.htm — 555 Line Numbers Status (accessed 2026-12-10): 555-0100 through 555-0199 remain set aside for television and movie use in Canada.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope — Scope (accessed 2026-12-10): Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

### phone.ca-invalid-exchange

Ten Canadian digits can still have an invalid exchange

The central-office code 155 begins with 1, outside the N=2-9 rule.

- [official] https://www.cnac.ca/about/faq.htm — What are CO Codes? (accessed 2026-12-10): Defines NXX-NXX-XXXX and uses Canadian area code 613 in its example. N is 2-9; X is 0-9.
- [official] https://www.nanpa.com/about — About the North American Numbering Plan, final two paragraphs (accessed 2026-12-10): Shared +1; ten digits; NXX-NXX-XXXX with N=2-9 and X=0-9.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope — Scope (accessed 2026-12-10): Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

### phone.us-invalid-area-leading-one

An area code cannot begin with one

The national area-code part 102 starts with 1, outside N=2-9.

- [official] https://www.nanpa.com/about — About the North American Numbering Plan, final two paragraphs (accessed 2026-12-10): Shared +1; ten digits; NXX-NXX-XXXX with N=2-9 and X=0-9.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope — Scope (accessed 2026-12-10): Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

### phone.us-invalid-exchange-leading-one

A central-office code cannot begin with one

Area code 202 does not rescue the central-office code 155, which violates N=2-9.

- [official] https://www.nanpa.com/about — About the North American Numbering Plan, final two paragraphs (accessed 2026-12-10): Shared +1; ten digits; NXX-NXX-XXXX with N=2-9 and X=0-9.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope — Scope (accessed 2026-12-10): Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

### phone.us-national-one-short

Nine national digits are one short

There are nine digits after country code 1 instead of the required ten.

- [official] https://www.nanpa.com/about — About the North American Numbering Plan, final two paragraphs (accessed 2026-12-10): Shared +1; ten digits; NXX-NXX-XXXX with N=2-9 and X=0-9.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope — Scope (accessed 2026-12-10): Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

### phone.cn-191-one-short

The 191 mobile prefix needs eleven national digits

The national significant portion has ten digits, one below the 11-digit 191 rule notified in 2018.

- [official] https://www.ituob.org/issues/1157-en/ — Telephone Service: China +86, communication of 6.IX.2018; rows 191, 162 and 167 (accessed 2026-12-10): The 2018 notification specifies exactly eleven national digits for prefixes 191, 162, and 167.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope — Scope (accessed 2026-12-10): Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

### phone.cn-191-one-long

The 191 mobile length has an upper boundary

The national significant portion has twelve digits, one above the notified 191 length.

- [official] https://www.ituob.org/issues/1157-en/ — Telephone Service: China +86, communication of 6.IX.2018; rows 191, 162 and 167 (accessed 2026-12-10): The 2018 notification specifies exactly eleven national digits for prefixes 191, 162, and 167.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope — Scope (accessed 2026-12-10): Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

### phone.cn-167-one-long

Virtual-operator mobile prefixes also have a length rule

The 167 virtual-operator prefix also requires eleven national significant digits in the cited notification; this fixture has twelve.

- [official] https://www.ituob.org/issues/1157-en/ — Telephone Service: China +86, communication of 6.IX.2018; rows 191, 162 and 167 (accessed 2026-12-10): The 2018 notification specifies exactly eleven national digits for prefixes 191, 162, and 167.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope — Scope (accessed 2026-12-10): Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

### phone.hk-fixed-one-short

A Hong Kong fixed-line field cannot lose one digit

The selected 210-leading fixed category requires eight digits. This deliberately has seven.

- [official] https://www.ofca.gov.hk/filemanager/ofca/en/content_311/no_plan.pdf — Issue 1.12.2026, last update 30.11.2026; page 16, Allocation/Assignment table, row 2100-0000 to 2109-9999 (accessed 2026-12-10): The selected fixed-line category uses eight national digits. Other Hong Kong categories can have different lengths.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope — Scope (accessed 2026-12-10): Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

### phone.hk-fixed-one-long

A Hong Kong fixed-line field cannot gain one digit

The selected 210-leading fixed category requires eight digits. This deliberately has nine.

- [official] https://www.ofca.gov.hk/filemanager/ofca/en/content_311/no_plan.pdf — Issue 1.12.2026, last update 30.11.2026; page 16, Allocation/Assignment table, row 2100-0000 to 2109-9999 (accessed 2026-12-10): The selected fixed-line category uses eight national digits. Other Hong Kong categories can have different lengths.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope — Scope (accessed 2026-12-10): Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

### phone.hk-mass-calling-one-long

The 9003 category has its own maximum

The nine-digit national portion exceeds the eight-digit maximum for S=3 mass-calling numbers, although other 900 service types can be longer.

- [official] https://www.ofca.gov.hk/filemanager/ofca/en/content_311/no_plan.pdf — Issue 1.12.2026, FAQ (7), page 4: 900-prefixed Infoline rules, S=3 (accessed 2026-12-10): 9003 mass-calling numbers have at most eight digits; the broader 900 category is not uniformly eight digits.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope — Scope (accessed 2026-12-10): Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

### phone.tw-taipei-one-short

Taipei code 2 needs nine significant digits

The Taipei national portion is eight digits, one below the nine-digit geographic rule in the 2023 table.

- [official] https://www.ituob.org/issues/1261-en/ — Telephone Service: +886, communication of 10.I.2023; geographic rows 2 and 3 (accessed 2026-12-10): The 2023 table specifies nine significant digits for Taipei and eight for Taoyuan.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope — Scope (accessed 2026-12-10): Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

### phone.tw-taipei-one-long

Taipei code 2 has a nine-digit boundary

The Taipei national portion has ten digits, one above its nine-digit rule.

- [official] https://www.ituob.org/issues/1261-en/ — Telephone Service: +886, communication of 10.I.2023; geographic rows 2 and 3 (accessed 2026-12-10): The 2023 table specifies nine significant digits for Taipei and eight for Taoyuan.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope — Scope (accessed 2026-12-10): Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

### phone.tw-taoyuan-one-short

Taoyuan uses a different geographic length

The Taoyuan national portion has seven digits, one below its eight-digit rule. The expected length differs from Taipei.

- [official] https://www.ituob.org/issues/1261-en/ — Telephone Service: +886, communication of 10.I.2023; geographic rows 2 and 3 (accessed 2026-12-10): The 2023 table specifies nine significant digits for Taipei and eight for Taoyuan.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope — Scope (accessed 2026-12-10): Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

### phone.de-drama-first

Berlin fiction-range first endpoint normalizes without trunk zero

The documented Berlin drama endpoint removes national prefix 0 and uses country code 49. Range membership is not subscriber assignment.

- [official] https://bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/DramaNumbers/artikel.html — Ortsnetzrufnummern, Berlin row (accessed 2026-12-10): Berlin drama range: (0)30 23125 000 through 999; permanently not assigned to subscribers.
- [official] https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-E.164C-2011-PDF-E.pdf — Dialling Procedures, Germany row; TSB note 3 (15 December 2011 edition) (accessed 2026-12-10): Historical reference for country code +49 and trunk conventions only; not used as a current allocation inventory.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

### phone.de-drama-last

Berlin fiction-range last endpoint normalizes without trunk zero

The documented Berlin drama endpoint removes national prefix 0 and uses country code 49. Range membership is not subscriber assignment.

- [official] https://bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/DramaNumbers/artikel.html — Ortsnetzrufnummern, Berlin row (accessed 2026-12-10): Berlin drama range: (0)30 23125 000 through 999; permanently not assigned to subscribers.
- [official] https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-E.164C-2011-PDF-E.pdf — Dialling Procedures, Germany row; TSB note 3 (15 December 2011 edition) (accessed 2026-12-10): Historical reference for country code +49 and trunk conventions only; not used as a current allocation inventory.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

### phone.de-area-only

An area code alone is not a subscriber number

030 supplies Berlin context but has no subscriber component. The published fiction examples illustrate the required distinction.

- [official] https://bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/DramaNumbers/artikel.html — Ortsnetzrufnummern, Berlin row (accessed 2026-12-10): Berlin drama range: (0)30 23125 000 through 999; permanently not assigned to subscribers.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

### phone.fr-drama-first

French fiction-range first endpoint normalizes

The 01 99 00 fiction root has a four-digit suffix. Preserve its endpoint digits and replace the national trunk prefix with +33.

- [official] https://www.arcep.fr/uploads/tx_gsavis/25-2215.pdf — Annex 1, plan version 1 January 2026, Numéros pour œuvres audiovisuelles, printed pages 54-55/67; general number formats (accessed 2026-12-10): The 01 99 00 root is reserved for audiovisual fiction. Metropolitan international notation uses +33 without the national prefix 0.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

### phone.fr-drama-last

French fiction-range last endpoint normalizes

The 01 99 00 fiction root has a four-digit suffix. Preserve its endpoint digits and replace the national trunk prefix with +33.

- [official] https://www.arcep.fr/uploads/tx_gsavis/25-2215.pdf — Annex 1, plan version 1 January 2026, Numéros pour œuvres audiovisuelles, printed pages 54-55/67; general number formats (accessed 2026-12-10): The 01 99 00 root is reserved for audiovisual fiction. Metropolitan international notation uses +33 without the national prefix 0.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

### phone.fr-truncated

A truncated French geographic value fails validation

This synthetic input has nine national digits instead of the ten-digit geographic representation; the 01 99 00 fiction root does not make a truncated suffix complete.

- [official] https://www.arcep.fr/uploads/tx_gsavis/25-2215.pdf — Annex 1, plan version 1 January 2026, Numéros pour œuvres audiovisuelles, printed pages 54-55/67; general number formats (accessed 2026-12-10): The 01 99 00 root is reserved for audiovisual fiction. Metropolitan international notation uses +33 without the national prefix 0.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

### phone.ie-mobile-drama-first

Irish mobile fiction-range first endpoint normalizes

The 089 011 fiction range is explicitly reserved. National prefix 0 is excluded when forming +353 followed by the national significant number.

- [official] https://www.comreg.ie/media/2024/04/ComReg-15136R4.pdf — Appendix 10, Table 3, 089 row, page 65/91 (accessed 2026-12-10): 089 subscriber numbers have seven digits; 089 011 0000 through 089 011 0999 are reserved for drama. Eight-digit mailbox numbers are a separate category.
- [official] https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-E.164C-2011-PDF-E.pdf — Dialling Procedures, Ireland row; TSB note 3 (15 December 2011 edition) (accessed 2026-12-10): Historical reference for country code +353 and trunk conventions only; not used as a current allocation inventory.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

### phone.ie-mobile-drama-last

Irish mobile fiction-range last endpoint normalizes

The 089 011 fiction range is explicitly reserved. National prefix 0 is excluded when forming +353 followed by the national significant number.

- [official] https://www.comreg.ie/media/2024/04/ComReg-15136R4.pdf — Appendix 10, Table 3, 089 row, page 65/91 (accessed 2026-12-10): 089 subscriber numbers have seven digits; 089 011 0000 through 089 011 0999 are reserved for drama. Eight-digit mailbox numbers are a separate category.
- [official] https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-E.164C-2011-PDF-E.pdf — Dialling Procedures, Ireland row; TSB note 3 (15 December 2011 edition) (accessed 2026-12-10): Historical reference for country code +353 and trunk conventions only; not used as a current allocation inventory.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

### phone.ie-mobile-truncated

An Irish subscriber component cannot lose a digit

The 089 input has six subscriber digits; Table 3 requires seven for subscriber numbers, with mailbox numbers treated separately.

- [official] https://www.comreg.ie/media/2024/04/ComReg-15136R4.pdf — Appendix 10, Table 3, 089 row, page 65/91 (accessed 2026-12-10): 089 subscriber numbers have seven digits; 089 011 0000 through 089 011 0999 are reserved for drama. Eight-digit mailbox numbers are a separate category.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

### phone.it-leading-zero-representation

Italian geographic zero survives normalization

The initial 0 identifies geographic numbering and is retained after +39. The short fixture is intentionally invalid; its paired validation case demonstrates that normalization does not establish validity.

- [official] https://www.agcom.it/sites/default/files/migration/attachment/Allegato%2020-2-2015.pdf — Annex A to decision 8/15/CIR, Article 7(2)-(3) (accessed 2026-12-10): Geographic numbering includes its initial 0. The 11-digit maximum has a one-extra-digit private-switchboard exception, so the overlength fixture uses 13 national digits.
- [official] https://www.itu.int/dms_pub/itu-t/oth/02/02/T020200006B0001PDFE.pdf — AGCOM communication 25 June 2012, numbering table, 02 Milano row, PDF page 3 (accessed 2026-12-10): The Milan geographic row lists a six-digit minimum. The short synthetic fixture has only five national digits; no subscriber is represented.
- [official] https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-E.164C-2011-PDF-E.pdf — Dialling Procedures, Italy row; TSB note 3 (15 December 2011 edition) (accessed 2026-12-10): Historical reference for country code +39 and trunk conventions only; not used as a current allocation inventory.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

### phone.it-too-short

Normalization does not make the short Milan fixture valid

The synthetic 02000 input has five national digits, below the six-digit Milan minimum in the cited AGCOM communication.

- [official] https://www.itu.int/dms_pub/itu-t/oth/02/02/T020200006B0001PDFE.pdf — AGCOM communication 25 June 2012, numbering table, 02 Milano row, PDF page 3 (accessed 2026-12-10): The Milan geographic row lists a six-digit minimum. The short synthetic fixture has only five national digits; no subscriber is represented.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

### phone.it-beyond-switchboard-limit

Thirteen geographic national digits exceed the switchboard exception

This 13-digit synthetic geographic input exceeds both the 11-digit ordinary maximum and the permitted one-extra-digit private-switchboard exception.

- [official] https://www.agcom.it/sites/default/files/migration/attachment/Allegato%2020-2-2015.pdf — Annex A to decision 8/15/CIR, Article 7(2)-(3) (accessed 2026-12-10): Geographic numbering includes its initial 0. The 11-digit maximum has a one-extra-digit private-switchboard exception, so the overlength fixture uses 13 national digits.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

### phone.es-geographic-one-short

A ES geographic value one digit too short is rejected

This synthetic geographic input has 8 national digits; the cited class requires 9. Other service classes are outside this assertion.

- [official] https://www.boe.es/buscar/act.php?id=BOE-A-2004-21841 — Annex, Plan nacional de numeración telefónica, sections 4.1-4.2, 5.1 and 6.1 (accessed 2026-12-10): Ordinary geographic numbers use nine national digits. Short codes and separately designated services have exceptions; these fixtures use the geographic 91 prefix.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

### phone.es-geographic-one-long

A ES geographic value one digit too long is rejected

This synthetic geographic input has 10 national digits; the cited class requires 9. Other service classes are outside this assertion.

- [official] https://www.boe.es/buscar/act.php?id=BOE-A-2004-21841 — Annex, Plan nacional de numeración telefónica, sections 4.1-4.2, 5.1 and 6.1 (accessed 2026-12-10): Ordinary geographic numbers use nine national digits. Short codes and separately designated services have exceptions; these fixtures use the geographic 91 prefix.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

### phone.nl-geographic-one-short

A NL geographic value one digit too short is rejected

This synthetic geographic input has 9 national digits; the cited class requires 10. Other service classes are outside this assertion.

- [official] https://www.acm.nl/system/files/documents/monitor-nummeruitgifte-2024.pdf — Monitor Nummeruitgifte 2024, April 2025, section 4.1.1, printed page 8/19 (accessed 2026-12-10): Geographic numbers have ten digits in national form including their area prefix. This is not a length rule for every Dutch service.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

### phone.nl-geographic-one-long

A NL geographic value one digit too long is rejected

This synthetic geographic input has 11 national digits; the cited class requires 10. Other service classes are outside this assertion.

- [official] https://www.acm.nl/system/files/documents/monitor-nummeruitgifte-2024.pdf — Monitor Nummeruitgifte 2024, April 2025, section 4.1.1, printed page 8/19 (accessed 2026-12-10): Geographic numbers have ten digits in national form including their area prefix. This is not a length rule for every Dutch service.
- [policy] https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract — Operation contract (accessed 2026-12-10): Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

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
