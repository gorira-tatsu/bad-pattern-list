# Apply Italian geographic length bounds with the switchboard exception

`phone.it-geographic-length` · official

## Why this matters

A numbering plan can contain exceptions to an ordinary maximum. Rejecting every Italian geographic value above eleven digits would ignore the cited one-extra-digit private-switchboard exception. At the other end, being parseable is not enough to satisfy a geographic minimum.

## What to do

Test a boundary that actually exceeds the stated exception, and retain the exception in the rule’s explanation. Keep formatting separate: the initial geographic zero remains significant, even when the overall input is too short. Use the dated Milan minimum only for the selected fixture rather than treating it as a live inventory of every Italian allocation.

## Read the example

`phone.it-beyond-switchboard-limit` supplies `0212345678901` and expects false. Its thirteen national digits exceed both the ordinary limit and the cited one-digit extension. `phone.it-too-short` also rejects `02000`, although another case can format it. False here means structural rejection, not verification of ownership, assignment, or delivery.

## Contract

Reject the five-digit Milan synthetic input and the thirteen-digit geographic input that exceeds even the cited private-switchboard exception.

## Scope and limits

- Countries/territories: IT.
- Operations: `validate`.
- Rule revision: 1
- Period or edition: Milan minimum from AGCOM June 25, 2012 notification; maximum and exception from AGCOM 8/15/CIR Article 7.

- The ordinary eleven-digit maximum has a one-extra-digit private-switchboard exception.
- The dated minimum table is not a current allocation inventory.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.it-too-short](../../cases/phone-eu.json) | `"02000"` | `{"kind":"equals","value":false}` |
| [phone.it-beyond-switchboard-limit](../../cases/phone-eu.json) | `"0212345678901"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 4 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

Inputs this contract rejects:

- [phone.it-too-short](../../cases/phone-eu.json): `"02000"` → `false`
- [phone.it-beyond-switchboard-limit](../../cases/phone-eu.json): `"0212345678901"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: AGCOM communication 25 June 2012, numbering table, 02 Milano row, PDF page 3](https://www.itu.int/dms_pub/itu-t/oth/02/02/T020200006B0001PDFE.pdf)
  Accessed 2026-12-10. The Milan geographic row lists a six-digit minimum. The short synthetic fixture has only five national digits; no subscriber is represented.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  Accessed 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.
- [official: Annex A to decision 8/15/CIR, Article 7(2)-(3)](https://www.agcom.it/sites/default/files/migration/attachment/Allegato%2020-2-2015.pdf)
  Accessed 2026-12-10. Geographic numbering includes its initial 0. The 11-digit maximum has a one-extra-digit private-switchboard exception, so the overlength fixture uses 13 national digits.

[All rules](index.md) · [Understand the results](../results.md)
