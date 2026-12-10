# Preserve the exact value of a JSON integer

`json.exact-integer-value` · policy

## Why this matters

A valid JSON integer can lose precision when a parser stores it in a JavaScript Number. Adjacent account IDs or counters can then become the same value. RFC 8259 permits numeric limits, so the test declares a stronger exact-integer requirement for applications that need it.

## What to do

Keep exact identifiers as strings across serialization boundaries, or select a parser and numeric type that preserve the required integer range. Do not convert through Number before BigInt. Keep expected values as strings in test fixtures too. This operation canonicalizes negative zero and excludes fractions, exponents, and composite JSON values.

## Read the example

`json.integer-two53-after` parses `9007199254740993` and expects the string `"9007199254740993"`. Native JSON parsing has already rounded it before the adapter formats the result. `json.integer-two63` is a positive control: `9223372036854775808` is exactly representable as Number. The adapter renders the parsed integer through BigInt so that shortest decimal formatting cannot create a false precision failure. The neighboring cases test actual information loss.

## Contract

Return the exact mathematical value of one bare JSON integer token as a canonical decimal string, including integers beyond binary64 precision. Render negative zero as zero.

## Scope and limits

- Countries/territories: general.
- Operations: `parse-integer`.
- Rule revision: 1
- Period or edition: Project exact-integer contract revision 1, adopted 2026-12-10; RFC 8259 December 2017 supplies syntax and interoperability limits.

- This is an explicit application contract, not a claim that RFC 8259 requires arbitrary precision.
- Fractions, exponents, whitespace, composite JSON values, and signed-zero preservation are outside this operation.
- Results are strings so the report format cannot round the expected integer.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [json.integer-zero](../../cases/json-integers.json) | `"0"` | `{"kind":"equals","value":"0"}` |
| [json.integer-negative-zero](../../cases/json-integers.json) | `"-0"` | `{"kind":"equals","value":"0"}` |
| [json.integer-safe-before](../../cases/json-integers.json) | `"9007199254740990"` | `{"kind":"equals","value":"9007199254740990"}` |
| [json.integer-safe-max](../../cases/json-integers.json) | `"9007199254740991"` | `{"kind":"equals","value":"9007199254740991"}` |
| [json.integer-two53](../../cases/json-integers.json) | `"9007199254740992"` | `{"kind":"equals","value":"9007199254740992"}` |
| [json.integer-two53-after](../../cases/json-integers.json) | `"9007199254740993"` | `{"kind":"equals","value":"9007199254740993"}` |
| [json.integer-two53-plus-two](../../cases/json-integers.json) | `"9007199254740994"` | `{"kind":"equals","value":"9007199254740994"}` |
| [json.integer-negative-safe-min](../../cases/json-integers.json) | `"-9007199254740991"` | `{"kind":"equals","value":"-9007199254740991"}` |
| [json.integer-negative-two53](../../cases/json-integers.json) | `"-9007199254740992"` | `{"kind":"equals","value":"-9007199254740992"}` |
| [json.integer-negative-two53-after](../../cases/json-integers.json) | `"-9007199254740993"` | `{"kind":"equals","value":"-9007199254740993"}` |
| [json.integer-int64-max](../../cases/json-integers.json) | `"9223372036854775807"` | `{"kind":"equals","value":"9223372036854775807"}` |
| [json.integer-two63](../../cases/json-integers.json) | `"9223372036854775808"` | `{"kind":"equals","value":"9223372036854775808"}` |
| [json.integer-two63-after](../../cases/json-integers.json) | `"9223372036854775809"` | `{"kind":"equals","value":"9223372036854775809"}` |
| [json.integer-negative-two63](../../cases/json-integers.json) | `"-9223372036854775808"` | `{"kind":"equals","value":"-9223372036854775808"}` |
| [json.integer-negative-two63-after](../../cases/json-integers.json) | `"-9223372036854775809"` | `{"kind":"equals","value":"-9223372036854775809"}` |
| [json.integer-uint64-max](../../cases/json-integers.json) | `"18446744073709551615"` | `{"kind":"equals","value":"18446744073709551615"}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 32 comparisons: 6 mismatches and 0 unsupported results.

| Sample | Adapter | Expected | Observed |
| --- | --- | --- | --- |
| json.integer-two53-after | native-json-number | `{"kind":"equals","value":"9007199254740993"}` | `{"kind":"value","value":"9007199254740992"}` |
| json.integer-negative-two53-after | native-json-number | `{"kind":"equals","value":"-9007199254740993"}` | `{"kind":"value","value":"-9007199254740992"}` |
| json.integer-int64-max | native-json-number | `{"kind":"equals","value":"9223372036854775807"}` | `{"kind":"value","value":"9223372036854775808"}` |
| json.integer-two63-after | native-json-number | `{"kind":"equals","value":"9223372036854775809"}` | `{"kind":"value","value":"9223372036854775808"}` |
| json.integer-negative-two63-after | native-json-number | `{"kind":"equals","value":"-9223372036854775809"}` | `{"kind":"value","value":"-9223372036854775808"}` |
| json.integer-uint64-max | native-json-number | `{"kind":"equals","value":"18446744073709551615"}` | `{"kind":"value","value":"18446744073709551616"}` |

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [standard: RFC 8259 section 6 Numbers](https://www.rfc-editor.org/rfc/rfc8259.html#section-6)
  Accessed 2026-12-10. JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
  Source edition: RFC 8259, December 2017
- [policy: Exact integer value contract, revision 1](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md)
  Accessed 2026-12-10. Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.
  Source edition: Project exact-integer contract revision 1

[All rules](index.md) · [Understand the results](../results.md)
