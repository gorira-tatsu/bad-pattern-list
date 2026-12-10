# Apply the cited Chinese mobile-category lengths

`phone.cn-mobile-length` · official

## Why this matters

A plausible mobile prefix can hide a missing or extra digit. The cited notification gives eleven national significant digits for the selected 191 and 167 categories. Checking that a value starts with +86 or a known mobile prefix is therefore insufficient.

## What to do

Apply length rules to the national significant portion, excluding the international calling code. Retain the prefix and source date in the test evidence: this notification does not establish a current allocation list for every Chinese number. Keep the one-short and one-long cases paired so a permissive parser cannot silently accept truncation or an extra trailing digit.

## Read the example

`phone.cn-191-one-short` supplies `+861910000000` and expects false. Its national portion has ten digits rather than the cited eleven. The synthetic value tests rejection only; no positive subscriber example is asserted. False is the declared validation result, not a statement about identity, ownership, or network reachability.

## Contract

Reject the selected 191 or 167 mobile-prefix input when its national significant number does not contain eleven digits.

## Scope and limits

- Countries/territories: CN.
- Operations: `validate`.
- Rule revision: 1
- Period or edition: MIIT communication September 6, 2018, published in ITU bulletin 1157.

- This dated notification is not a current allocation inventory for every Chinese prefix.
- The fixtures are invalid boundaries; no positive subscriber acceptance is established.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.cn-191-one-short](../../cases/phone-asia-na.json) | `"+861910000000"` | `{"kind":"equals","value":false}` |
| [phone.cn-191-one-long](../../cases/phone-asia-na.json) | `"+86191000000000"` | `{"kind":"equals","value":false}` |
| [phone.cn-167-one-long](../../cases/phone-asia-na.json) | `"+86167000000000"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 6 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

Inputs this contract rejects:

- [phone.cn-191-one-short](../../cases/phone-asia-na.json): `"+861910000000"` → `false`
- [phone.cn-191-one-long](../../cases/phone-asia-na.json): `"+86191000000000"` → `false`
- [phone.cn-167-one-long](../../cases/phone-asia-na.json): `"+86167000000000"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: Telephone Service: China +86, communication of 6.IX.2018; rows 191, 162 and 167](https://www.ituob.org/issues/1157-en/)
  Accessed 2026-12-10. The 2018 notification specifies exactly eleven national digits for prefixes 191, 162, and 167.
- [policy: Scope](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope)
  Accessed 2026-12-10. Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

[All rules](index.md) · [Understand the results](../results.md)
