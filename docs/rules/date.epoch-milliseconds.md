# Preserve epoch milliseconds across 32-bit second boundaries

`date.epoch-milliseconds` · standard

## Why this matters

Unix-epoch counting does not inherently stop in 2038. The failure occurs when a system stores epoch seconds in a signed 32-bit integer. JavaScript dates can represent these instants, but an application can still introduce wrapping through bitwise coercion, a database field, or a native interface. A 64-bit operating system alone does not establish that every interface uses a 64-bit time value.

## What to do

Keep units explicit and avoid coercing epoch seconds with `| 0`. Test the conversion boundary separately from storage and external services. This rule checks JavaScript conversion to finite millisecond counts; it does not exercise an OS clock or native `time_t` ABI. Use the [epoch evidence](../evidence/epoch.md) to understand those limits.

## Read the example

`date.epoch-2038-after` converts `"2038-01-19T03:14:08Z"` to `2147483648000` milliseconds. The corresponding seconds exceed the signed 32-bit maximum by one. A negative result indicates wrapping, not a valid interpretation of the supplied instant.

## Contract

Convert an explicit-offset ISO instant to its exact finite Unix-epoch millisecond count without signed or unsigned 32-bit wrapping.

## Scope and limits

- Countries/territories: general.
- Operations: `epoch-milliseconds`.
- Rule revision: 1
- Period or edition: ECMA-262 2024 time-value contract; synthetic boundary instants in 1901, 1970, 2038 and 2106.

- This operation requires an explicit offset; the date context timeZone does not override the instant.
- The fixtures use whole seconds and do not test leap seconds, submillisecond precision or the maximum ECMAScript time range.
- JavaScript conversion tests do not test a native time_t ABI, OS clock, database column, serialization format or external service.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [date.epoch-epoch-zero](../../cases/date-epoch.json) | `"1970-01-01T00:00:00Z"` | `{"kind":"equals","value":0}` |
| [date.epoch-2038-before](../../cases/date-epoch.json) | `"2038-01-19T03:14:06Z"` | `{"kind":"equals","value":2147483646000}` |
| [date.epoch-2038-at](../../cases/date-epoch.json) | `"2038-01-19T03:14:07Z"` | `{"kind":"equals","value":2147483647000}` |
| [date.epoch-2038-after](../../cases/date-epoch.json) | `"2038-01-19T03:14:08Z"` | `{"kind":"equals","value":2147483648000}` |
| [date.epoch-1901-before](../../cases/date-epoch.json) | `"1901-12-13T20:45:51Z"` | `{"kind":"equals","value":-2147483649000}` |
| [date.epoch-1901-at](../../cases/date-epoch.json) | `"1901-12-13T20:45:52Z"` | `{"kind":"equals","value":-2147483648000}` |
| [date.epoch-1901-after](../../cases/date-epoch.json) | `"1901-12-13T20:45:53Z"` | `{"kind":"equals","value":-2147483647000}` |
| [date.epoch-2106-before](../../cases/date-epoch.json) | `"2106-02-07T06:28:14Z"` | `{"kind":"equals","value":4294967294000}` |
| [date.epoch-2106-at](../../cases/date-epoch.json) | `"2106-02-07T06:28:15Z"` | `{"kind":"equals","value":4294967295000}` |
| [date.epoch-2106-after](../../cases/date-epoch.json) | `"2106-02-07T06:28:16Z"` | `{"kind":"equals","value":4294967296000}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 50 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [standard: ECMA-262 2024 section 21.4.1.1 Time Values and Time Range](https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range)
  Accessed 2026-12-10. Time values count integer milliseconds from 1970-01-01T00:00:00Z, ignore leap seconds, and range from -8640000000000000 to 8640000000000000.
- [official: DESCRIPTION and ERRORS (EOVERFLOW)](https://man7.org/linux/man-pages/man2/time.2.html)
  Accessed 2026-12-10. time() counts epoch seconds. A 32-bit time_t ABI overflows at 2038-01-19 03:14:08 UTC even when running on a 64-bit kernel; this is an ABI boundary, not an inherent limit of epoch counting.
- [official: Constructor; epochMilliseconds property](https://tc39.es/proposal-temporal/docs/instant.html)
  Accessed 2026-12-10. Temporal.Instant supports 100 million days on either side of the epoch and exposes integer epoch milliseconds. These fixtures use exact whole seconds, avoiding submillisecond truncation.

[All rules](index.md) · [Understand the results](../results.md)
