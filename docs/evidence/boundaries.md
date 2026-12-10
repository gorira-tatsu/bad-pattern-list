# Boundary contracts

These cases exercise explicit contracts. Passing does not establish general name validity or acceptance of every ISO 8601 representation.

## Strict full-date parsing

`date-boundaries.json` tests day zero/one/end/overflow, month zero/twelve, February limits, four-digit year limits, omitted zero padding, trailing whitespace, and a full timestamp passed to a date-only operation.

The expected grammar is [RFC 3339 section 5.6](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6), with calendar restrictions in section 5.7 and leap years in Appendix C. The four-digit year field includes `0000`; these tests use a proleptic Gregorian calendar. Expanded or negative years and timestamps fail this chosen date-only contract, regardless of whether another ISO format accepts them. Sources checked on 2026-12-10.

## String preservation and nonempty boundary

`name-boundaries.json` tests 19/20/21 ASCII code units, multibyte characters, supplementary-plane characters, combining sequences, an empty string, a space-only string, and escaped control characters. These are synthetic string stress fixtures, not examples of legal personal names.

Preservation returns the original string exactly. Nonempty means `input.length > 0`, without trimming. A space-only string therefore passes nonempty. This is project policy, not a recommended registration rule.

[ECMA-262 section 6.1.4](https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type) defines strings as UTF-16 code units. UTF-8 byte counts, Unicode code-point counts and grapheme counts are different units. Sources checked on 2026-12-10.

The separate API tests exercise the case-schema input bound at 16,383, 16,384, and 16,385 UTF-16 code units, including a supplementary-character pair at the exact limit. That resource limit is not a name-length policy. CLI integration tests also cover malformed input, duplicate IDs, empty selections, worker timeout, failed HTTP pipes, and imports that must not overwrite existing cases.

## Literal missing-value names

`"Null"`, `"NULL"`, and `"undefined"` are ordinary strings under the preservation contract. They are not JSON `null` or a missing property. The empty string is another distinct string. [RFC 8259 sections 3 and 7](https://www.rfc-editor.org/rfc/rfc8259.html#section-3) distinguishes these value types. The collection preserves the literal strings; API tests separately verify that actual null and an omitted input are rejected by the current string-input schema rather than coerced to empty text. This tests the package's data handling, not a real database or a person's legal name.
