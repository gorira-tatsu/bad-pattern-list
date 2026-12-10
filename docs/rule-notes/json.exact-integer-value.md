## Why this matters

A valid JSON integer can lose precision when a parser stores it in a JavaScript Number. Adjacent account IDs or counters can then become the same value. RFC 8259 permits numeric limits, so the test declares a stronger exact-integer requirement for applications that need it.

## What to do

Keep exact identifiers as strings across serialization boundaries, or select a parser and numeric type that preserve the required integer range. Do not convert through Number before BigInt. Keep expected values as strings in test fixtures too. This operation canonicalizes negative zero and excludes fractions, exponents, and composite JSON values.

## Read the example

`json.integer-two53-after` parses `9007199254740993` and expects the string `"9007199254740993"`. Native JSON parsing has already rounded it before the adapter formats the result. `json.integer-two63` is a positive control: `9223372036854775808` is exactly representable as Number. The adapter renders the parsed integer through BigInt so that shortest decimal formatting cannot create a false precision failure. The neighboring cases test actual information loss.
