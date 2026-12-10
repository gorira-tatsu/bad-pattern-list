# Preserve Italy's significant geographic zero

`phone.it-significant-zero` · policy

## Why this matters

Zero is not always a removable national prefix. In the selected Italian geographic representation it remains part of the number after +39. A generic “strip leading zero, prepend country code” helper produces the wrong result, even if it works for the UK or Germany.

## What to do

Store phone values as strings and delegate country-specific representation to the phone library. Keep normalization separate from acceptance checks: a parser may produce an international-looking string for an input that is too short to be a valid subscriber number. This deliberately short fixture tests that distinction without inventing a real subscriber.

## Read the example

`phone.it-leading-zero-representation` takes `02000` with IT context and expects `+3902000`. The 0 after +39 must survive. The separate `phone.it-too-short` validation case uses the same input and expects false. Together they show why a nonempty formatter result is not a sufficient validation condition.

## Contract

When representing the selected Italian geographic input internationally, retain its initial national significant zero after +39.

## Scope and limits

- Countries/territories: IT.
- Operations: `e164`.
- Rule revision: 1
- Period or edition: AGCOM 8/15/CIR Article 7 and dated ITU structural references in the case.

- The deliberately short synthetic input is invalid as a subscriber number despite being representable.
- Successful normalization is not validation, assignment, or reachability.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.it-leading-zero-representation](../../cases/phone-eu.json) | `"02000"` | `{"kind":"equals","value":"+3902000"}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 2 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: Annex A to decision 8/15/CIR, Article 7(2)-(3)](https://www.agcom.it/sites/default/files/migration/attachment/Allegato%2020-2-2015.pdf)
  Accessed 2026-12-10. Geographic numbering includes its initial 0. The 11-digit maximum has a one-extra-digit private-switchboard exception, so the overlength fixture uses 13 national digits.
- [official: AGCOM communication 25 June 2012, numbering table, 02 Milano row, PDF page 3](https://www.itu.int/dms_pub/itu-t/oth/02/02/T020200006B0001PDFE.pdf)
  Accessed 2026-12-10. The Milan geographic row lists a six-digit minimum. The short synthetic fixture has only five national digits; no subscriber is represented.
- [official: Dialling Procedures, Italy row; TSB note 3 (15 December 2011 edition)](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-E.164C-2011-PDF-E.pdf)
  Accessed 2026-12-10. Historical reference for country code +39 and trunk conventions only; not used as a current allocation inventory.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  Accessed 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

[All rules](index.md) · [Understand the results](../results.md)
