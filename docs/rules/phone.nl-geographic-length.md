# Apply the Netherlands geographic number length

`phone.nl-geographic-length` · official

## Why this matters

A length check needs to specify which representation it counts. The selected Dutch geographic rule counts ten digits in national form, including the initial 0 and area prefix. Mixing that count with international notation can produce an off-by-one rejection or accept an incomplete number.

## What to do

Interpret the input as national geographic format under NL context before applying this boundary. Do not carry the ten-digit condition over to every Dutch service, such as separately described machine-to-machine categories. Keep both short and long examples so the check cannot accidentally become a minimum-only or maximum-only rule.

## Read the example

`phone.nl-geographic-one-short` supplies `020222222` and expects false: it has nine national-format digits. Its paired `02022222222` input has eleven and also fails. These synthetic cases test the selected Amsterdam category’s shape. False means contract rejection; the tests perform no allocation search, ownership verification, or call to establish reachability.

## Contract

Reject the selected Amsterdam national-format input when it has nine or eleven digits instead of ten including national prefix 0.

## Scope and limits

- Countries/territories: NL.
- Operations: `validate`.
- Rule revision: 1
- Period or edition: ACM numbering report 2025, as cited in the fixtures.

- This does not establish a universal Dutch service-number length.
- Only the selected geographic invalid boundaries are tested.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [phone.nl-geographic-one-short](../../cases/phone-eu.json) | `"020222222"` | `{"kind":"equals","value":false}` |
| [phone.nl-geographic-one-long](../../cases/phone-eu.json) | `"02022222222"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 4 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

Inputs this contract rejects:

- [phone.nl-geographic-one-short](../../cases/phone-eu.json): `"020222222"` → `false`
- [phone.nl-geographic-one-long](../../cases/phone-eu.json): `"02022222222"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [official: Monitor Nummeruitgifte 2024, April 2025, section 4.1.1, printed page 8/19](https://www.acm.nl/system/files/documents/monitor-nummeruitgifte-2024.pdf)
  Accessed 2026-12-10. Geographic numbers have ten digits in national form including their area prefix. This is not a length rule for every Dutch service.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  Accessed 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

[All rules](index.md) · [Understand the results](../results.md)
