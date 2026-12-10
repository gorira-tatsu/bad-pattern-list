# Preserve the original string

`name.preserve-original` · policy

## Why this matters

A name field can lose information before validation even begins. Splitting on spaces assumes a fixed number of name parts; trimming, removing punctuation, or normalizing Unicode changes the submitted string. Treating the literal text `Null` as a missing value can erase a person's input entirely. This rule isolates preservation from any separate business policy about acceptable input.

## What to do

Keep the original string when collecting or transferring it. If search or display needs a normalized copy, make that transformation explicit and retain the original. Do not use this preservation check to claim that a value is a real person's name. The stress fixtures include control characters to detect data loss, not to recommend accepting them in every form. See the [name guidance](../evidence/name.md).

## Read the example

`name.literal-null-title` passes the string `"Null"` to `preserve` and expects the identical string `"Null"`. Returning JSON `null`, an empty string, or a missing property fails this contract. The fixture tests representation, not identity.

## Contract

Return the identical UTF-16 code-unit sequence without trimming, splitting, truncation, or normalization.

## Scope and limits

- Countries/territories: general.
- Operations: `preserve`.
- Rule revision: 1
- Period or edition: Version 1 project contract, adopted 2026-12-10.

- This is string preservation, not a legal-name or identity validator.
- Control characters and repeated letters in stress fixtures are not claimed to be valid personal names.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [name.boundary-ascii-19](../../cases/name-boundaries.json) | `"xxxxxxxxxxxxxxxxxxx"` | `{"kind":"equals","value":"xxxxxxxxxxxxxxxxxxx"}` |
| [name.boundary-ascii-20](../../cases/name-boundaries.json) | `"xxxxxxxxxxxxxxxxxxxx"` | `{"kind":"equals","value":"xxxxxxxxxxxxxxxxxxxx"}` |
| [name.boundary-ascii-21](../../cases/name-boundaries.json) | `"xxxxxxxxxxxxxxxxxxxxx"` | `{"kind":"equals","value":"xxxxxxxxxxxxxxxxxxxxx"}` |
| [name.boundary-multibyte-20](../../cases/name-boundaries.json) | `"名名名名名名名名名名名名名名名名名名名名"` | `{"kind":"equals","value":"名名名名名名名名名名名名名名名名名名名名"}` |
| [name.boundary-supplementary-10](../../cases/name-boundaries.json) | `"𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷"` | `{"kind":"equals","value":"𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷"}` |
| [name.boundary-combining-20](../../cases/name-boundaries.json) | `"éééééééééééééééééééé"` | `{"kind":"equals","value":"éééééééééééééééééééé"}` |
| [name.boundary-nul-roundtrip](../../cases/name-boundaries.json) | `"A\u0000B"` | `{"kind":"equals","value":"A\u0000B"}` |
| [name.boundary-line-break-roundtrip](../../cases/name-boundaries.json) | `"A\nB"` | `{"kind":"equals","value":"A\nB"}` |
| [name.literal-null-title](../../cases/name-boundaries.json) | `"Null"` | `{"kind":"equals","value":"Null"}` |
| [name.literal-null-upper](../../cases/name-boundaries.json) | `"NULL"` | `{"kind":"equals","value":"NULL"}` |
| [name.literal-undefined](../../cases/name-boundaries.json) | `"undefined"` | `{"kind":"equals","value":"undefined"}` |
| [name.empty-preserve](../../cases/name-boundaries.json) | `""` | `{"kind":"equals","value":""}` |
| [name.mononym](../../cases/name.json) | `"Sora"` | `{"kind":"equals","value":"Sora"}` |
| [name.diacritic](../../cases/name.json) | `"Zoë Example"` | `{"kind":"equals","value":"Zoë Example"}` |
| [name.decomposed](../../cases/name.json) | `"Zoë Example"` | `{"kind":"equals","value":"Zoë Example"}` |
| [name.apostrophe](../../cases/name.json) | `"Ari O'Example"` | `{"kind":"equals","value":"Ari O'Example"}` |
| [name.hyphen](../../cases/name.json) | `"Ari-Lin Example"` | `{"kind":"equals","value":"Ari-Lin Example"}` |
| [name.arabic](../../cases/name.json) | `"نور مثال"` | `{"kind":"equals","value":"نور مثال"}` |
| [name.japanese](../../cases/name.json) | `"例示 太郎"` | `{"kind":"equals","value":"例示 太郎"}` |
| [name.multiple-parts](../../cases/name.json) | `"Ana Luz de Ejemplo"` | `{"kind":"equals","value":"Ana Luz de Ejemplo"}` |
| [name.long](../../cases/name.json) | `"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"` | `{"kind":"equals","value":"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"}` |
| [name.surrounding-space](../../cases/name.json) | `"  Sora Example  "` | `{"kind":"equals","value":"  Sora Example  "}` |
| [name.supplementary](../../cases/name.json) | `"𠮷野 例"` | `{"kind":"equals","value":"𠮷野 例"}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 69 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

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
- [guidance: To split or not to split?; Strategies for splitting up names](https://www.w3.org/International/questions/qa-personal-names)
  Accessed 2026-12-10. Name structures vary; requiring a family name or inferring components from word order excludes some users.
- [guidance: Implications for character support](https://www.w3.org/International/questions/qa-personal-names)
  Accessed 2026-12-10. Name collection can require non-Latin scripts and accented characters; Unicode supports these repertoires.
- [standard: UAX #15 revision 58: §1.1 Canonical and Compatibility Equivalence; §1.2 Normalization Forms](https://www.unicode.org/reports/tr15/tr15-58.html#Norm_Forms)
  Accessed 2026-12-10. Canonically equivalent text can have different code-point sequences; normalization transforms representations, so exact preservation must not normalize.
- [standard: ECMA-262 §6.1.4: The String Type](https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type)
  Accessed 2026-12-10. Strings are sequences of UTF-16 code units; supplementary characters use surrogate pairs, and empty strings have zero length.
- [guidance: Other things](https://www.w3.org/International/questions/qa-personal-names)
  Accessed 2026-12-10. Personal-name fields should allow punctuation such as apostrophes and hyphens.
- [guidance: To split or not to split?](https://www.w3.org/International/questions/qa-personal-names)
  Accessed 2026-12-10. Allow enough space for longer names; character count and storage byte count are different limits.

[All rules](index.md) · [Understand the results](../results.md)
