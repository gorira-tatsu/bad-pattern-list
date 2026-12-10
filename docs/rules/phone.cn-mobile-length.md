# Apply the cited Chinese mobile-category lengths

`phone.cn-mobile-length` · official

Reject the selected 191 or 167 mobile-prefix input when its national significant number does not contain eleven digits.

## Scope

- Countries/territories: CN.
- Operations: `validate`.
- Period or edition: MIIT communication September 6, 2018, published in ITU bulletin 1157.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- This dated notification is not a current allocation inventory for every Chinese prefix.
- The fixtures are invalid boundaries; no positive subscriber acceptance is established.

## Evidence

- [official: Telephone Service: China +86, communication of 6.IX.2018; rows 191, 162 and 167](https://www.ituob.org/issues/1157-en/)
  Accessed 2026-12-10. The 2018 notification specifies exactly eleven national digits for prefixes 191, 162, and 167.
- [policy: Scope](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope)
  Accessed 2026-12-10. Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.cn-191-one-short](../../cases/phone-asia-na.json) | CN | validate |
| [phone.cn-191-one-long](../../cases/phone-asia-na.json) | CN | validate |
| [phone.cn-167-one-long](../../cases/phone-asia-na.json) | CN | validate |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
