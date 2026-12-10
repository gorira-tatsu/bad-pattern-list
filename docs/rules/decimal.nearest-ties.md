# Select the tie-breaking rule explicitly

`decimal.nearest-ties` · policy

## Why this matters

“Round to nearest” does not decide an exact tie. It also does not say whether the input represents an exact decimal value or an already rounded binary Number.

## What to do

Specify the number of fractional places and the tie-breaking mode. `half-up` chooses away from zero at a tie. `half-even` chooses the nearest result with an even retained digit. Keep these arithmetic choices separate from legal or product rules.

## Read the example

`decimal.round-negative-half-up` maps `-2.5` to `-3`. `decimal.round-negative-even-lower` maps the same value to `-2`. `decimal.round-positive-1005` expects `1.01` at two places because the input is the exact decimal `1.005`. Native `toFixed` instead operates on its binary approximation.

## Contract

Round the exact decimal value to the requested fractional places. half-up resolves exact ties away from zero; half-even resolves ties to an even retained digit.

## Scope and limits

- Countries/territories: general.
- Operations: `decimal-round`.
- Rule revision: 1
- Period or edition: Project contract revision 1, adopted 2026-12-10, using General Decimal Arithmetic 1.70 rounding definitions.

- This is an arithmetic contract, not a currency-scale, accounting, invoice, or tax rule.
- Signed-zero preservation, exponent notation and values outside the bounded plain-decimal profile are not covered.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [decimal.round-positive-1005](../../cases/decimal.json) | `"1.005"` | `{"kind":"equals","value":"1.01"}` |
| [decimal.round-positive-2675](../../cases/decimal.json) | `"2.675"` | `{"kind":"equals","value":"2.68"}` |
| [decimal.round-negative-1005](../../cases/decimal.json) | `"-1.005"` | `{"kind":"equals","value":"-1.01"}` |
| [decimal.round-negative-2675](../../cases/decimal.json) | `"-2.675"` | `{"kind":"equals","value":"-2.68"}` |
| [decimal.round-positive-half-up](../../cases/decimal.json) | `"2.5"` | `{"kind":"equals","value":"3"}` |
| [decimal.round-negative-half-up](../../cases/decimal.json) | `"-2.5"` | `{"kind":"equals","value":"-3"}` |
| [decimal.round-even-lower](../../cases/decimal.json) | `"2.5"` | `{"kind":"equals","value":"2"}` |
| [decimal.round-even-upper](../../cases/decimal.json) | `"3.5"` | `{"kind":"equals","value":"4"}` |
| [decimal.round-negative-even-lower](../../cases/decimal.json) | `"-2.5"` | `{"kind":"equals","value":"-2"}` |
| [decimal.round-negative-even-upper](../../cases/decimal.json) | `"-3.5"` | `{"kind":"equals","value":"-4"}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 20 comparisons: 4 mismatches and 4 unsupported results.

| Sample | Adapter | Expected | Observed |
| --- | --- | --- | --- |
| decimal.round-positive-1005 | native-number | `{"kind":"equals","value":"1.01"}` | `{"kind":"value","value":"1.00"}` |
| decimal.round-positive-2675 | native-number | `{"kind":"equals","value":"2.68"}` | `{"kind":"value","value":"2.67"}` |
| decimal.round-negative-1005 | native-number | `{"kind":"equals","value":"-1.01"}` | `{"kind":"value","value":"-1.00"}` |
| decimal.round-negative-2675 | native-number | `{"kind":"equals","value":"-2.68"}` | `{"kind":"value","value":"-2.67"}` |

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [standard: Arithmetic context: rounding algorithms](https://speleotrove.com/decimal/damodel.html)
  Accessed 2026-12-10. The model distinguishes nearest with ties away from zero, nearest with ties to even, and truncation toward zero. A product must select a mode explicitly.
  Source edition: General Decimal Arithmetic 1.70 (2009-04-07)
- [policy: Bounded decimal arithmetic profile](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md)
  Accessed 2026-12-10. Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.
  Source edition: Project decimal arithmetic contract revision 1

[All rules](index.md) · [Understand the results](../results.md)
