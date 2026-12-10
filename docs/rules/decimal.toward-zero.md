# Truncate toward zero, not toward negative infinity

`decimal.toward-zero` · policy

## Why this matters

Rounding “down” can mean truncation or mathematical floor in different APIs. Those operations disagree on negative values.

## What to do

Use the selected mode's definition, not its informal name. This rule uses `down` to mean discarding digits toward zero. The native adapter reports this mode as unsupported because `toFixed` does not offer it.

## Read the example

`decimal.round-negative-truncate` maps `-1.239` to `-1.23` at two fractional places. Rounding toward negative infinity would produce `-1.24`, which violates this contract. `decimal.round-positive-truncate` maps `1.239` to `1.23`.

## Contract

Discard fractional digits beyond the requested places without increasing the magnitude, including for negative values.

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
| [decimal.round-positive-truncate](../../cases/decimal.json) | `"1.239"` | `{"kind":"equals","value":"1.23"}` |
| [decimal.round-negative-truncate](../../cases/decimal.json) | `"-1.239"` | `{"kind":"equals","value":"-1.23"}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 4 comparisons: 0 mismatches and 2 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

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
