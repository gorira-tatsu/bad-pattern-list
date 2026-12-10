# Apply the cited Taiwanese geographic lengths

`phone.tw-geographic-length` · official

Reject the selected Taipei area-2 input outside nine national significant digits and the selected Taoyuan area-3 input below eight digits.

## Scope

- Countries/territories: TW.
- Operations: `validate`.
- Period or edition: Communication January 10, 2023, ITU bulletin 1261 geographic rows 2 and 3.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- The dated category table is not a current inventory of every Taiwanese number.
- Only the selected invalid boundaries are tested.

## Evidence

- [official: Telephone Service: +886, communication of 10.I.2023; geographic rows 2 and 3](https://www.ituob.org/issues/1261-en/)
  Accessed 2026-12-10. The 2023 table specifies nine significant digits for Taipei and eight for Taoyuan.
- [policy: Scope](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope)
  Accessed 2026-12-10. Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.tw-taipei-one-short](../../cases/phone-asia-na.json) | TW | validate |
| [phone.tw-taipei-one-long](../../cases/phone-asia-na.json) | TW | validate |
| [phone.tw-taoyuan-one-short](../../cases/phone-asia-na.json) | TW | validate |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
