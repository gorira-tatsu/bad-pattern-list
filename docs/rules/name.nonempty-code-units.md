# Measure nonempty without trimming

`name.nonempty-code-units` · policy

Return true exactly when the input has at least one UTF-16 code unit.

## Scope

- Countries/territories: geographically general.
- Operations: `nonempty`.
- Period or edition: Version 1 project contract, adopted 2026-12-10.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- A whitespace-only string is nonempty under this contract.
- A registration form may choose a different policy; this rule does not establish name validity.

## Evidence

- [policy: String preservation and nonempty boundary](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md)
  Accessed 2026-12-10. The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard: ECMA-262 section 6.1.4 The String Type](https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type)
  Accessed 2026-12-10. JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.
- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy)
  Accessed 2026-12-10. preserve returns the identical UTF-16 sequence without trimming, splitting or normalization; nonempty returns whether its length exceeds zero. Neither operation validates identity.
- [standard: ECMA-262 §6.1.4: The String Type](https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type)
  Accessed 2026-12-10. Strings are sequences of UTF-16 code units; supplementary characters use surrogate pairs, and empty strings have zero length.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [name.boundary-space-only](../../cases/name-boundaries.json) | general | nonempty |
| [name.boundary-empty-nonempty](../../cases/name-boundaries.json) | general | nonempty |
| [name.empty](../../cases/name.json) | general | nonempty |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
