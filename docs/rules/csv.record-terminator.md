# Treat a final CSV line break as a record terminator

`csv.record-terminator` · policy

## Why this matters

An optional final line break can produce different row counts in CSV parsers. An unexpected empty row can become a blank database record or cause validation errors.

## What to do

Declare how final terminators and empty records are handled. This profile has no header and treats one final CRLF as the terminator of the last record. The adapters retain their configured outputs so a difference is visible rather than silently removing rows.

## Read the example

`csv.final-crlf` supplies `a,b` followed by CRLF and expects `[["a","b"]]`. `csv.two-records-final-crlf` expects two records, not three. RFC 4180 section 2 point 2 permits the last record to end with a line break. The corpus does not generalize this choice to empty files or blank interior records.

## Contract

Parse all records as data with no header. A single optional final CRLF terminates the last record without adding an empty record.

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
| [csv.two-records](../../cases/csv.json) | `"a,b\r\nc,d"` | `{"kind":"equals","value":"[[\"a\",\"b\"],[\"c\",\"d\"]]"}` |
| [csv.final-crlf](../../cases/csv.json) | `"a,b\r\n"` | `{"kind":"equals","value":"[[\"a\",\"b\"]]"}` |
| [csv.two-records-final-crlf](../../cases/csv.json) | `"a,b\r\nc,d\r\n"` | `{"kind":"equals","value":"[[\"a\",\"b\"],[\"c\",\"d\"]]"}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 6 comparisons: 2 mismatches and 0 unsupported results.

| Sample | Adapter | Expected | Observed |
| --- | --- | --- | --- |
| csv.final-crlf | papaparse | `{"kind":"equals","value":"[[\"a\",\"b\"]]"}` | `{"kind":"value","value":"[[\"a\",\"b\"],[\"\"]]"}` |
| csv.two-records-final-crlf | papaparse | `{"kind":"equals","value":"[[\"a\",\"b\"],[\"c\",\"d\"]]"}` | `{"kind":"value","value":"[[\"a\",\"b\"],[\"c\",\"d\"],[\"\"]]"}` |

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [guidance: RFC 4180 section 2, points 1-3 and file production](https://www.rfc-editor.org/rfc/rfc4180.html#section-2)
  Accessed 2026-12-10. Records use CRLF. The last record can have an ending line break. A header is optional, and the project profile declares that no header is present.
  Source edition: RFC 4180, October 2005 (Informational)
- [policy: String-table contract, revision 1](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md)
  Accessed 2026-12-10. Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.
  Source edition: Project rfc4180-table contract revision 1

[All rules](index.md) · [Understand the results](../results.md)
