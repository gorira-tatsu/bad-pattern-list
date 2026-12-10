# Epoch boundaries and the year 2038

Unix-epoch counting does not inherently stop in 2038. The failure occurs when seconds are represented as a signed 32-bit integer. Its maximum is 2,147,483,647 seconds, corresponding to 2038-01-19T03:14:07Z. The following second exceeds that representation. Linux documents this failure for a 32-bit `time_t` ABI even on a 64-bit kernel. See [time(2), EOVERFLOW](https://man7.org/linux/man-pages/man2/time.2.html) and [time_t(3type), history and notes](https://man7.org/linux/man-pages/man3/time_t.3type.html).

## Executable contract

`epoch-milliseconds` converts an ISO datetime with an explicit offset into a finite numeric count of milliseconds since 1970-01-01T00:00:00Z. The input offset determines the instant; the case's `context.timeZone` does not override it. Missing offsets fail instead of silently using the host's local timezone.

[ECMA-262 2024, Time Values and Time Range](https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range) defines millisecond values over a range of ±8,640,000,000,000,000 milliseconds. A conforming JavaScript `Date` is therefore not limited to signed 32-bit epoch seconds. [Temporal.Instant](https://tc39.es/proposal-temporal/docs/instant.html) supports the same day range with nanosecond representation and exposes epoch milliseconds. [Luxon toMillis](https://moment.github.io/luxon/api-docs/index.html#datetimetomillis) returns epoch milliseconds.

The ten synthetic cases in [date-epoch.json](../../cases/date-epoch.json) cover epoch zero and each of these boundaries immediately before, at, and after its limit:

| Boundary | At the boundary | Epoch seconds |
| --- | --- | ---: |
| Signed 32-bit minimum | 1901-12-13T20:45:52Z | -2147483648 |
| Signed 32-bit maximum | 2038-01-19T03:14:07Z | 2147483647 |
| Unsigned 32-bit maximum | 2106-02-07T06:28:15Z | 4294967295 |

Expected milliseconds are fixed integer constants, not calculated by the compared libraries. The unsigned boundary tests the numeric representation; it does not claim a particular OS uses that representation. Whole-second inputs avoid submillisecond rounding and leap-second semantics.

```sh
node dist/cli.js run cases/date-epoch.json --adapter native-date,temporal,luxon
printf '%s\n' '2038-01-19T03:14:08Z' | node dist/cli.js probe - \
  --domain date --operation epoch-milliseconds --input-format lines
```

## What a pass establishes

The current Node reference, Temporal polyfill and Luxon adapters matched all ten fixed expectations in the local verification. Published [results](../comparisons/latest.md) and the [version matrix](../comparisons/version-matrix.md) retain the exact tested versions and environment; use their actual rows for version-specific claims.

These tests exercise JavaScript library conversion. They do not exercise a 32-bit OS ABI, native addon, database column, network protocol or the system clock. Test those boundaries separately with the same values. A successful library conversion cannot prevent a later narrowing conversion.

JavaScript application code can also introduce the overflow:

```js
const seconds = 2147483648;
seconds | 0; // -2147483648
```

Bitwise operations use signed 32-bit conversion, as specified by [ECMA-262 ToInt32](https://tc39.es/ecma262/2024/multipage/abstract-operations.html#sec-toint32). Avoid using bitwise coercion to truncate epoch seconds. Keep units explicit and inspect the width and signedness of every external storage or transport field.
