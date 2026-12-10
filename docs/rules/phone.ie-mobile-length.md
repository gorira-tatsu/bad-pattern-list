# Apply the selected Irish mobile length

`phone.ie-mobile-length` · official

## Why this matters

Length rules depend on the type of number, not just the country. The selected Irish 089 subscriber category has seven subscriber digits, while the cited plan describes mailbox numbers separately. Flattening both categories into one universal length risks rejecting a legitimate distinct service.

## What to do

Identify the intended category and test its complete number shape. Preserve the distinction between national prefix, mobile code, and subscriber component when reviewing a failure. Keep the source’s mailbox exception visible instead of “fixing” a library to enforce the subscriber rule on every Irish input. The tests here do not claim coverage of all Irish services.

## Read the example

`phone.ie-mobile-truncated` supplies `089011000` and expects false. After 089, only six subscriber digits remain rather than seven. The case checks a missing-digit boundary beside the documented drama-range normalization examples. False is a validation-policy result, not a subscriber lookup or a statement that anyone owns the input.

## Contract

Reject the selected 089 subscriber input when it lacks one of the seven subscriber digits following the national mobile prefix.

## Scope and limits

- Countries/territories: IE.
- Operations: `validate`.
- Rule revision: 1
- Period or edition: ComReg 15136R4, April 2024, Appendix 10 Table 3.

- Eight-digit mailbox numbers are a separate category.
- The rule does not describe every Irish service prefix.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.ie-mobile-truncated](../../cases/phone-eu.json) | `"089011000"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 2 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

Inputs this contract rejects:

- [phone.ie-mobile-truncated](../../cases/phone-eu.json): `"089011000"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: Appendix 10, Table 3, 089 row, page 65/91](https://www.comreg.ie/media/2024/04/ComReg-15136R4.pdf)
  Accessed 2026-12-10. 089 subscriber numbers have seven digits; 089 011 0000 through 089 011 0999 are reserved for drama. Eight-digit mailbox numbers are a separate category.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  Accessed 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

[All rules](index.md) · [Understand the results](../results.md)
