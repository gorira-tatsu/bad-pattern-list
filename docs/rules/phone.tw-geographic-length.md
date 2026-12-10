# Apply the cited Taiwanese geographic lengths

`phone.tw-geographic-length` · official

## Why this matters

A single national length can be the wrong rule even within geographic numbering. The cited Taiwan table distinguishes the selected Taipei area-2 and Taoyuan area-3 categories. A fixed-length form based on only one area risks rejecting another area or accepting a truncated value.

## What to do

Interpret the geographic prefix and then check the corresponding national significant length. Exclude +886 from that count and do not confuse it with domestic dialing notation. Preserve the notification date when upgrading metadata; these selected rows are not a complete, current inventory of all allocations or service categories.

## Read the example

`phone.tw-taipei-one-short` supplies `+88620000000` and expects false: the area-2 national portion has eight digits instead of the cited nine. The Taoyuan short case is tested separately against its eight-digit category. False means that this structural contract rejects the synthetic input, not that a subscriber or its ownership was checked.

## Contract

Reject the selected Taipei area-2 input outside nine national significant digits and the selected Taoyuan area-3 input below eight digits.

## Scope and limits

- Countries/territories: TW.
- Operations: `validate`.
- Rule revision: 1
- Period or edition: Communication January 10, 2023, ITU bulletin 1261 geographic rows 2 and 3.

- The dated category table is not a current inventory of every Taiwanese number.
- Only the selected invalid boundaries are tested.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.tw-taipei-one-short](../../cases/phone-asia-na.json) | `"+88620000000"` | `{"kind":"equals","value":false}` |
| [phone.tw-taipei-one-long](../../cases/phone-asia-na.json) | `"+8862000000000"` | `{"kind":"equals","value":false}` |
| [phone.tw-taoyuan-one-short](../../cases/phone-asia-na.json) | `"+8863000000"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 6 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

Inputs this contract rejects:

- [phone.tw-taipei-one-short](../../cases/phone-asia-na.json): `"+88620000000"` → `false`
- [phone.tw-taipei-one-long](../../cases/phone-asia-na.json): `"+8862000000000"` → `false`
- [phone.tw-taoyuan-one-short](../../cases/phone-asia-na.json): `"+8863000000"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: Telephone Service: +886, communication of 10.I.2023; geographic rows 2 and 3](https://www.ituob.org/issues/1261-en/)
  Accessed 2026-12-10. The 2023 table specifies nine significant digits for Taipei and eight for Taoyuan.
- [policy: Scope](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope)
  Accessed 2026-12-10. Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

[All rules](index.md) · [Understand the results](../results.md)
