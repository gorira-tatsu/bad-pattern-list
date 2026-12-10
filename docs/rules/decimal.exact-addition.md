# Add decimal values without binary conversion

`decimal.exact-addition` · policy

## Why this matters

Converting decimal text to a binary Number can lose precision before any arithmetic occurs. The loss can remain visible after a later subtraction.

## What to do

Keep decimal input as strings until it reaches the chosen decimal implementation. Select enough precision for the bounded operation. This rule does not choose a currency scale or invoice policy.

## Read the example

`decimal.add-tenths` expects `0.1 + 0.2` to produce the string `0.3`. `decimal.add-integer-cancellation` expects `9007199254740993 + -9007199254740992` to produce `1`. Binary conversion can change the first operand before cancellation. The expected values are exact decimal sums, not outputs copied from the compared package.

## Contract

Return the exact sum of the two bounded decimal strings as a plain decimal string without redundant fractional zeroes.

## Scope and limits

- Countries/territories: general.
- Operations: `decimal-add`.
- Rule revision: 1
- Period or edition: Project contract revision 1, adopted 2026-12-10, using General Decimal Arithmetic 1.70 rounding definitions.

- This is an arithmetic contract, not a currency-scale, accounting, invoice, or tax rule.
- Signed-zero preservation, exponent notation and values outside the bounded plain-decimal profile are not covered.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [decimal.add-tenths](../../cases/decimal.json) | `"0.1"` | `{"kind":"equals","value":"0.3"}` |
| [decimal.add-seven-tenths](../../cases/decimal.json) | `"0.7"` | `{"kind":"equals","value":"0.8"}` |
| [decimal.add-negative-tenths](../../cases/decimal.json) | `"-0.1"` | `{"kind":"equals","value":"-0.3"}` |
| [decimal.add-integer-successor](../../cases/decimal.json) | `"9007199254740992"` | `{"kind":"equals","value":"9007199254740993"}` |
| [decimal.add-integer-cancellation](../../cases/decimal.json) | `"9007199254740993"` | `{"kind":"equals","value":"1"}` |
| [decimal.add-trailing-zeroes](../../cases/decimal.json) | `"1.20"` | `{"kind":"equals","value":"3.5"}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 12 comparisons: 5 mismatches and 0 unsupported results.

| Sample | Adapter | Expected | Observed |
| --- | --- | --- | --- |
| decimal.add-tenths | native-number | `{"kind":"equals","value":"0.3"}` | `{"kind":"value","value":"0.30000000000000004"}` |
| decimal.add-seven-tenths | native-number | `{"kind":"equals","value":"0.8"}` | `{"kind":"value","value":"0.7999999999999999"}` |
| decimal.add-negative-tenths | native-number | `{"kind":"equals","value":"-0.3"}` | `{"kind":"value","value":"-0.30000000000000004"}` |
| decimal.add-integer-successor | native-number | `{"kind":"equals","value":"9007199254740993"}` | `{"kind":"value","value":"9007199254740992"}` |
| decimal.add-integer-cancellation | native-number | `{"kind":"equals","value":"1"}` | `{"kind":"value","value":"0"}` |

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [standard: Arithmetic operations: add](https://speleotrove.com/decimal/daops.html#refadd)
  Accessed 2026-12-10. Addition aligns decimal coefficients and adds their signed values before applying the chosen precision. The bounded project inputs fit within the configured 50-digit precision.
  Source edition: General Decimal Arithmetic 1.70 (2009-04-07)
- [policy: Bounded decimal arithmetic profile](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md)
  Accessed 2026-12-10. Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.
  Source edition: Project decimal arithmetic contract revision 1

[All rules](index.md) · [Understand the results](../results.md)
