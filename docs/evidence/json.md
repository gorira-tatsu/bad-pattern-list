# JSON integer precision

## Exact integer value contract

The `json` domain uses `parse-integer` with the `exact-integer` policy. Input is one bare decimal JSON integer token. Output is the exact mathematical value as a decimal string. Negative zero becomes `"0"`. Fractions, exponents, whitespace, arrays, and objects are outside this operation. These limits keep numeric precision separate from JSON formatting choices.

[RFC 8259 section 6](https://www.rfc-editor.org/rfc/rfc8259.html#section-6), December 2017, permits implementations to impose numeric limits. It describes the interoperable integer range for widely used binary64 implementations as `-(2^53) + 1` through `2^53 - 1`. The project contract requires preservation beyond that range. A mismatch outside the range is a limitation for this use case, not proof that a parser violates the RFC.

The 16 synthetic cases cover zero, negative zero, both signs around `2^53`, signed 64-bit boundaries, and `2^64 - 1`. Expected values were calculated with integer arithmetic. Inputs and expectations remain JSON strings in the fixture files, so loading a fixture cannot round them before the comparison.

## Adapter behavior

`native-json-number` calls `JSON.parse`, which produces a JavaScript `Number`. It then uses `BigInt(parsedNumber).toString()` to print the exact integer already held by that Number. This conversion does not recover lost digits. For `9007199254740993`, the Number has already become `9007199254740992`.

This rendering matters at `2^63`. That power of two is exactly representable, but `String(parsedNumber)` uses a shortest roundtripping decimal spelling. The adapter prints its exact integer value so that a spelling difference is not reported as precision loss. The cases immediately before and after `2^63` still expose actual rounding.

[lossless-json](https://github.com/josdejong/lossless-json) uses the default `parse()` numeric policy. It returns `LosslessNumber` values backed by text. The adapter reads that parsed value, converts the integer text to `BigInt`, and returns its canonical decimal string. It never converts through Number and never substitutes the original input for the parser's result. Both adapters normalize negative zero under the declared contract.

The pinned comparison versions are `lossless-json` **4.3.4** and **3.0.2**, verified against the npm registry on 2026-12-10. The version matrix records the measured outcomes and exact artifacts. The package is optional and development-only; the library has no production dependency on it.

## Using the result

For identifiers that must retain their decimal digits, agree on a string representation at system boundaries. For numeric arithmetic, select a parser and numeric type that preserve the required range. Converting an already-rounded Number to BigInt cannot repair it. Test database drivers and serializers separately because this operation covers parsing a single JSON token, not an entire data pipeline.

The [rule page](../rules/json.exact-integer-value.md) links inputs, expected values, measured results, and sources. The standard edition belongs to the source metadata. Rule revision `1` identifies this project's comparison contract. Neither is the compared library's version.
