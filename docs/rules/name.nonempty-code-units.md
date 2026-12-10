# Measure nonempty without trimming

`name.nonempty-code-units` · policy

## Why this matters

“Required” and “nonempty” can mean different things. A validator that trims first treats a space-only string as empty; a validator that checks the original string's length does not. Comparing those validators without stating the policy creates an apparent disagreement whose cause is hidden preprocessing, not a defect in JavaScript's string handling.

## What to do

Decide whether your field requires any input, visible text, or a domain-specific value. Keep those checks separate. This operation deliberately uses the original UTF-16 code-unit length and performs no trimming. It does not count displayed characters, authenticate a name, or establish that whitespace is useful registration data. A form can adopt a stricter policy, but should name and test that policy separately. See the [boundary policy](../evidence/boundaries.md).

## Read the example

`name.boundary-space-only` supplies `" "`, a string containing one space, and expects `true`. Its length exceeds zero. The paired empty string `""` expects `false`. An actual `null` value is a different type and is rejected by case validation.

## Contract

Return true exactly when the input has at least one UTF-16 code unit.

## Scope and limits

- Countries/territories: general.
- Operations: `nonempty`.
- Rule revision: 1
- Period or edition: Version 1 project contract, adopted 2026-12-10.

- A whitespace-only string is nonempty under this contract.
- A registration form may choose a different policy; this rule does not establish name validity.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [name.boundary-space-only](../../cases/name-boundaries.json) | `" "` | `{"kind":"equals","value":true}` |
| [name.boundary-empty-nonempty](../../cases/name-boundaries.json) | `""` | `{"kind":"equals","value":false}` |
| [name.empty](../../cases/name.json) | `""` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 9 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

Inputs this contract rejects:

- [name.boundary-empty-nonempty](../../cases/name-boundaries.json): `""` → `false`
- [name.empty](../../cases/name.json): `""` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [policy: String preservation and nonempty boundary](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md)
  Accessed 2026-12-10. The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard: ECMA-262 section 6.1.4 The String Type](https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type)
  Accessed 2026-12-10. JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.
- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy)
  Accessed 2026-12-10. preserve returns the identical UTF-16 sequence without trimming, splitting or normalization; nonempty returns whether its length exceeds zero. Neither operation validates identity.
- [standard: ECMA-262 §6.1.4: The String Type](https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type)
  Accessed 2026-12-10. Strings are sequences of UTF-16 code units; supplementary characters use surrogate pairs, and empty strings have zero length.

[All rules](index.md) · [Understand the results](../results.md)
