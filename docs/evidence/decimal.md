# Decimal arithmetic and rounding evidence

The 18 cases compare exact decimal addition and explicitly selected rounding modes. They do not establish accounting, tax, or currency correctness.

## Bounded decimal arithmetic profile

Inputs are strings with an optional minus sign, at most 20 integer digits, and at most 20 fractional digits. Exponents, leading plus signs, redundant leading integer zeroes, whitespace, NaN, Infinity, and signed-zero preservation are outside this profile. Addition returns a plain decimal string without redundant fractional zeroes. Rounding returns exactly the requested 0–20 fractional digits.

The [General Decimal Arithmetic specification, version 1.70](https://speleotrove.com/decimal/daops.html#refadd) defines decimal addition. Its [arithmetic model](https://speleotrove.com/decimal/damodel.html) defines the selected rounding modes:

| Mode | Exact tie or discarded digits | Example at zero fractional places |
| --- | --- | --- |
| `half-up` | Choose the nearest result; ties increase magnitude | `-2.5` becomes `-3` |
| `half-even` | Choose the nearest result; ties select an even retained digit | `2.5` becomes `2`; `3.5` becomes `4` |
| `down` | Discard digits toward zero | `-1.9` becomes `-1` |

The project selects these definitions and its output format. It does not assert complete conformance to that specification. Expected values were independently checked with Python's decimal arithmetic using 50-digit precision and the matching modes.

## Compared implementations

`decimal-js` constructs values directly from strings. It uses `Decimal.clone({ precision: 50 })`, `plus().toFixed()` for addition, and `toFixed(places, mode)` for rounding. Fifty significant digits exceed the maximum exact addition result within this bounded input profile. A clone avoids changing a caller's global Decimal configuration. See the [decimal.js API](https://mikemcl.github.io/decimal.js/#precision).

`native-number` converts the strings to ECMAScript Number values, then uses addition or `toFixed`. [ECMA-262, 16th edition, Number](https://262.ecma-international.org/16.0/#sec-ecmascript-language-types-number-type) specifies binary64 representation. [`toFixed`](https://262.ecma-international.org/16.0/#sec-number.prototype.tofixed) rounds the already represented Number, which can differ from the exact input decimal. It has no selectable half-even or toward-zero option, so those operations are reported as unsupported. No corrective epsilon or alternate arithmetic is added.

`0.1 + 0.2` tests decimal precision. `9007199254740993 + -9007199254740992` tests precision lost before cancellation. `1.005` and `-1.005`, rounded to two places, distinguish decimal ties from nearby binary representations. An observed mismatch is a difference from this exact-decimal contract, not proof that JavaScript violates ECMAScript.

Package versions and rule editions are separate. The matrix pins decimal.js 10.6.0 and 10.4.3; the arithmetic source remains version 1.70 and the project contract revision remains 1. Actual run results and artifact fingerprints are in the [comparison report](../comparisons/latest.md) and [version matrix](../comparisons/version-matrix.md).
