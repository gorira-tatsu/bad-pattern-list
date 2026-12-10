# Parse quoted CSV fields without splitting their contents

`csv.quoted-fields` · policy

## Why this matters

Commas and line breaks can be part of a field. Splitting text on commas or line breaks before parsing destroys that distinction. A quote inside a quoted field is represented by two quotes.

## What to do

Use a CSV parser with an explicit delimiter and record separator. Preserve the field text after unquoting. Do not flatten embedded line breaks or remove quotation marks before parsing.

## Read the example

`csv.quoted-comma` turns `"a,b",c` into `[["a,b","c"]]`. `csv.embedded-crlf` keeps a CRLF within the first field. `csv.escaped-quote` decodes `"a""b",c` to a first field containing `a"b`. RFC 4180 section 2 points 5–7 explain these forms.

## Contract

Preserve commas and CRLF inside quoted fields and decode doubled quotes as one literal quote.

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
| [csv.quoted-comma](../../cases/csv.json) | `"\"a,b\",c"` | `{"kind":"equals","value":"[[\"a,b\",\"c\"]]"}` |
| [csv.escaped-quote](../../cases/csv.json) | `"\"a\"\"b\",c"` | `{"kind":"equals","value":"[[\"a\\\"b\",\"c\"]]"}` |
| [csv.embedded-crlf](../../cases/csv.json) | `"\"a\r\nb\",c"` | `{"kind":"equals","value":"[[\"a\\r\\nb\",\"c\"]]"}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 6 comparisons: 0 mismatches and 0 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [guidance: RFC 4180 section 2, points 5-7 and escaped production](https://www.rfc-editor.org/rfc/rfc4180.html#section-2)
  Accessed 2026-12-10. Double quotes enclose fields containing commas or CRLF. A literal quote inside a quoted field is doubled.
  Source edition: RFC 4180, October 2005 (Informational)
- [policy: String-table contract, revision 1](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md)
  Accessed 2026-12-10. Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.
  Source edition: Project rfc4180-table contract revision 1

[All rules](index.md) · [Understand the results](../results.md)
