# Name evidence

These 12 synthetic strings test an explicit storage policy. They do not establish whether a person's name is genuine, legally accepted, or culturally typical. Source access date: 2026-12-10.

## Project policy

For `context.policy: "preserve-original"`:

- `preserve` returns the identical UTF-16 code-unit sequence. It must not trim, truncate, split, reorder, change case, transliterate, or normalize it.
- `nonempty` returns whether the string contains at least one code unit. It does not trim first or assess name validity.

These are project requirements, not universal rules for personal names. A product that intentionally normalizes or trims input needs a different contract and should retain the original separately if required.

## Sources and case mapping

[W3C Internationalization: Personal names around the world](https://www.w3.org/International/questions/qa-personal-names) is design **guidance**, not a name-validation standard. Its headings below explain why rigid field assumptions can lose information. Exact output equality comes from the project policy above.

| Case ID | Source heading or section | Policy consequence and limit |
| --- | --- | --- |
| `name.mononym` | W3C: Strategies for splitting up names | Preserve one component; no mandatory second token. |
| `name.diacritic` | W3C: Implications for character support | Retain U+00EB; ASCII is insufficient for this input. |
| `name.decomposed` | UAX #15 §§1.1–1.2; ECMA-262 §6.1.4 | Keep U+0065 U+0308; canonical equivalence does not imply identical strings. |
| `name.apostrophe` | W3C: Other things | Keep the apostrophe; do not strip punctuation. |
| `name.hyphen` | W3C: Other things | Keep the hyphen; do not split the input. |
| `name.arabic` | W3C: Implications for character support | Retain Arabic characters and logical order. |
| `name.japanese` | W3C: Implications for character support; Strategies for splitting up names | Retain the supplied script and ordering. |
| `name.multiple-parts` | W3C: To split or not to split? | Preserve every component and space. |
| `name.long` | W3C: To split or not to split? | Preserve 84 ASCII characters; this artificial stress string is not evidence of legal name length. |
| `name.surrounding-space` | Project policy; ECMA-262 §6.1.4 | Preserve leading and trailing spaces. W3C does not prescribe this choice. |
| `name.supplementary` | ECMA-262 §6.1.4 | Preserve U+20BB7's surrogate pair without corruption. |
| `name.empty` | Project policy; ECMA-262 §6.1.4 | Zero code units gives `false`; Unicode itself permits empty strings. |

[ECMA-262 §6.1.4, The String Type](https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type) defines UTF-16 code-unit sequences and supplementary character representation. [Unicode UAX #15 revision 58, §§1.1–1.2](https://www.unicode.org/reports/tr15/tr15-58.html#Norm_Forms) distinguishes canonical equivalence and normalization forms. Neither specification decides a product's name-collection policy.

## Limits

All fixtures were authored for this project, not taken from personal records. Passing demonstrates preservation for these inputs only. It does not measure identity verification, grapheme counting, sorting, search equivalence, locale-aware formatting, rendering, or protection against malicious input. Those tasks need separate operations and evidence.
