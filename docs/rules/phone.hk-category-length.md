# Apply category-specific Hong Kong lengths

`phone.hk-category-length` · official

## Why this matters

“Every Hong Kong number has eight digits” is too broad. The fixtures target particular fixed-number and mass-calling categories, each with its cited boundary. Applying one length check to an entire jurisdiction can reject other services that follow different rules.

## What to do

Choose the service category before applying its length condition. Count the national digits without +852, and keep category-specific exceptions visible in the evidence. The OFCA document URL changes in place, so record and review the edition rather than assuming a stable URL means unchanged rules. These tests deliberately use invalid boundaries instead of claiming unverified positive subscriber examples.

## Read the example

`phone.hk-mass-calling-one-long` supplies `+852900300000` and expects false. The national portion has nine digits, exceeding the selected 9003 category’s eight-digit boundary. That false records validation rejection within this category; it is not a live lookup or evidence about the ownership of any number.

## Contract

Reject the selected 210 fixed-category input outside eight digits, and the selected 9003 mass-calling input above eight digits.

## Scope and limits

- Countries/territories: HK.
- Operations: `validate`.
- Rule revision: 1
- Period or edition: OFCA numbering plan issue December 1, 2026, page 16 and FAQ (7).

- Hong Kong numbers are not universally eight digits across every service category.
- The mutable source URL must be checked for edition changes.
- Invalid boundary fixtures do not establish positive subscriber coverage.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.hk-fixed-one-short](../../cases/phone-asia-na.json) | `"+8522100000"` | `{"kind":"equals","value":false}` |
| [phone.hk-fixed-one-long](../../cases/phone-asia-na.json) | `"+852210000000"` | `{"kind":"equals","value":false}` |
| [phone.hk-mass-calling-one-long](../../cases/phone-asia-na.json) | `"+852900300000"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 6 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

Inputs this contract rejects:

- [phone.hk-fixed-one-short](../../cases/phone-asia-na.json): `"+8522100000"` → `false`
- [phone.hk-fixed-one-long](../../cases/phone-asia-na.json): `"+852210000000"` → `false`
- [phone.hk-mass-calling-one-long](../../cases/phone-asia-na.json): `"+852900300000"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: Issue 1.12.2026, last update 30.11.2026; page 16, Allocation/Assignment table, row 2100-0000 to 2109-9999](https://www.ofca.gov.hk/filemanager/ofca/en/content_311/no_plan.pdf)
  Accessed 2026-12-10. The selected fixed-line category uses eight national digits. Other Hong Kong categories can have different lengths.
- [policy: Scope](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope)
  Accessed 2026-12-10. Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.
- [official: Issue 1.12.2026, FAQ (7), page 4: 900-prefixed Infoline rules, S=3](https://www.ofca.gov.hk/filemanager/ofca/en/content_311/no_plan.pdf)
  Accessed 2026-12-10. 9003 mass-calling numbers have at most eight digits; the broader 900 category is not uniformly eight digits.

[All rules](index.md) · [Understand the results](../results.md)
