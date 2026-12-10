# Preserve CSV field values as strings

`csv.preserve-field-text` · policy

## Why this matters

CSV field syntax does not tell an importer which values are numbers or nulls. Automatic conversion can remove leading zeroes, round long identifiers, or treat the name Null as missing.

## What to do

Keep fields as strings until a separate application schema defines conversion. Preserve spaces. Decide explicitly whether empty text means an absent value. String parsing does not make formula-like cells safe to open in a spreadsheet.

## Read the example

`csv.null-and-empty` parses `NULL,,Null` as `[["NULL","","Null"]]`. These are three different strings. `csv.leading-zeroes` retains `007`; `csv.large-integer-text` retains every digit without passing through Number.

## Contract

Return field strings without trimming, numeric or null conversion, or expression evaluation.

## Scope and limits

- Countries/territories: general.
- Operations: `parse-csv`.
- Rule revision: 1
- Period or edition: Project rfc4180-table contract revision 1 adopted 2026-12-10; RFC 4180 October 2005 format reference.

- RFC 4180 is Informational and does not define every CSV dialect.
- This profile fixes comma delimiters, CRLF record separators, no header, and string values.
- No malformed CSV, streaming, character-set decoding, or spreadsheet-export security guarantee is tested.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [csv.leading-zeroes](../../cases/csv.json) | `"007,00012"` | `{"kind":"equals","value":"[[\"007\",\"00012\"]]"}` |
| [csv.large-integer-text](../../cases/csv.json) | `"9007199254740993,18446744073709551615"` | `{"kind":"equals","value":"[[\"9007199254740993\",\"18446744073709551615\"]]"}` |
| [csv.null-and-empty](../../cases/csv.json) | `"NULL,,Null"` | `{"kind":"equals","value":"[[\"NULL\",\"\",\"Null\"]]"}` |
| [csv.spaces](../../cases/csv.json) | `" a , b "` | `{"kind":"equals","value":"[[\" a \",\" b \"]]"}` |
| [csv.empty-quoted](../../cases/csv.json) | `"\"\",x"` | `{"kind":"equals","value":"[[\"\",\"x\"]]"}` |
| [csv.formula-text](../../cases/csv.json) | `"\"=1+1\",safe"` | `{"kind":"equals","value":"[[\"=1+1\",\"safe\"]]"}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 12 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [guidance: RFC 4180 section 2, point 4 and field production](https://www.rfc-editor.org/rfc/rfc4180.html#section-2)
  Accessed 2026-12-10. Spaces belong to field content. The documented field grammar does not assign numbers, null values, or executable expressions.
  Source edition: RFC 4180, October 2005 (Informational)
- [policy: String-table contract, revision 1](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md)
  Accessed 2026-12-10. Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.
  Source edition: Project rfc4180-table contract revision 1

[All rules](index.md) · [Understand the results](../results.md)
