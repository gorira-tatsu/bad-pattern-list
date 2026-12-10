# Preserve the original string

`name.preserve-original` · policy

Return the identical UTF-16 code-unit sequence without trimming, splitting, truncation, or normalization.

## Scope

- Countries/territories: geographically general.
- Operations: `preserve`.
- Period or edition: Version 1 project contract, adopted 2026-12-10.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- This is string preservation, not a legal-name or identity validator.
- Control characters and repeated letters in stress fixtures are not claimed to be valid personal names.

## Evidence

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

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [name.boundary-ascii-19](../../cases/name-boundaries.json) | general | preserve |
| [name.boundary-ascii-20](../../cases/name-boundaries.json) | general | preserve |
| [name.boundary-ascii-21](../../cases/name-boundaries.json) | general | preserve |
| [name.boundary-multibyte-20](../../cases/name-boundaries.json) | general | preserve |
| [name.boundary-supplementary-10](../../cases/name-boundaries.json) | general | preserve |
| [name.boundary-combining-20](../../cases/name-boundaries.json) | general | preserve |
| [name.boundary-nul-roundtrip](../../cases/name-boundaries.json) | general | preserve |
| [name.boundary-line-break-roundtrip](../../cases/name-boundaries.json) | general | preserve |
| [name.literal-null-title](../../cases/name-boundaries.json) | general | preserve |
| [name.literal-null-upper](../../cases/name-boundaries.json) | general | preserve |
| [name.literal-undefined](../../cases/name-boundaries.json) | general | preserve |
| [name.empty-preserve](../../cases/name-boundaries.json) | general | preserve |
| [name.mononym](../../cases/name.json) | general | preserve |
| [name.diacritic](../../cases/name.json) | general | preserve |
| [name.decomposed](../../cases/name.json) | general | preserve |
| [name.apostrophe](../../cases/name.json) | general | preserve |
| [name.hyphen](../../cases/name.json) | general | preserve |
| [name.arabic](../../cases/name.json) | general | preserve |
| [name.japanese](../../cases/name.json) | general | preserve |
| [name.multiple-parts](../../cases/name.json) | general | preserve |
| [name.long](../../cases/name.json) | general | preserve |
| [name.surrounding-space](../../cases/name.json) | general | preserve |
| [name.supplementary](../../cases/name.json) | general | preserve |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
