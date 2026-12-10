# Preserve epoch milliseconds across 32-bit second boundaries

`date.epoch-milliseconds` · standard

Convert an explicit-offset ISO instant to its exact finite Unix-epoch millisecond count without signed or unsigned 32-bit wrapping.

## Scope

- Countries/territories: geographically general.
- Operations: `epoch-milliseconds`.
- Period or edition: ECMA-262 2024 time-value contract; synthetic boundary instants in 1901, 1970, 2038 and 2106.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- This operation requires an explicit offset; the date context timeZone does not override the instant.
- The fixtures use whole seconds and do not test leap seconds, submillisecond precision or the maximum ECMAScript time range.
- JavaScript conversion tests do not test a native time_t ABI, OS clock, database column, serialization format or external service.

## Evidence

- [standard: ECMA-262 2024 section 21.4.1.1 Time Values and Time Range](https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range)
  Accessed 2026-12-10. Time values count integer milliseconds from 1970-01-01T00:00:00Z, ignore leap seconds, and range from -8640000000000000 to 8640000000000000.
- [official: DESCRIPTION and ERRORS (EOVERFLOW)](https://man7.org/linux/man-pages/man2/time.2.html)
  Accessed 2026-12-10. time() counts epoch seconds. A 32-bit time_t ABI overflows at 2038-01-19 03:14:08 UTC even when running on a 64-bit kernel; this is an ABI boundary, not an inherent limit of epoch counting.
- [official: Constructor; epochMilliseconds property](https://tc39.es/proposal-temporal/docs/instant.html)
  Accessed 2026-12-10. Temporal.Instant supports 100 million days on either side of the epoch and exposes integer epoch milliseconds. These fixtures use exact whole seconds, avoiding submillisecond truncation.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [date.epoch-epoch-zero](../../cases/date-epoch.json) | general | epoch-milliseconds |
| [date.epoch-2038-before](../../cases/date-epoch.json) | general | epoch-milliseconds |
| [date.epoch-2038-at](../../cases/date-epoch.json) | general | epoch-milliseconds |
| [date.epoch-2038-after](../../cases/date-epoch.json) | general | epoch-milliseconds |
| [date.epoch-1901-before](../../cases/date-epoch.json) | general | epoch-milliseconds |
| [date.epoch-1901-at](../../cases/date-epoch.json) | general | epoch-milliseconds |
| [date.epoch-1901-after](../../cases/date-epoch.json) | general | epoch-milliseconds |
| [date.epoch-2106-before](../../cases/date-epoch.json) | general | epoch-milliseconds |
| [date.epoch-2106-at](../../cases/date-epoch.json) | general | epoch-milliseconds |
| [date.epoch-2106-after](../../cases/date-epoch.json) | general | epoch-milliseconds |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
