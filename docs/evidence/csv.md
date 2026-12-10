# CSV field and record boundaries

## String-table contract

`parse-csv` uses the `rfc4180-table` policy. It accepts comma-delimited records with CRLF separators and no header. Every field remains a string. Output is a JSON-encoded array of string arrays so the comparison can retain empty fields and embedded line breaks.

[RFC 4180 section 2](https://www.rfc-editor.org/rfc/rfc4180.html#section-2), October 2005, documents a common CSV format. It is Informational, not a universal CSV standard. The project selects a specific dialect and adds an explicit no-type-conversion policy. That prevents a parser from silently turning `007` into a number or `NULL` into a missing value.

The 12 synthetic cases cover quoted commas, doubled quotes, quoted CRLF, leading zeroes, large integer text, spaces, empty fields, null-looking text, and final record terminators. The last record may have a final CRLF. Under this contract, that terminator does not introduce another empty record. Empty files, blank interior records, and malformed CSV are outside this fixture set.

## Adapter settings

[csv-parse's sync API](https://csv.js.org/parse/api/sync/) uses `delimiter: ','`, `record_delimiter: '\r\n'`, `columns: false`, `cast: false`, `trim: false`, and `skip_empty_lines: false`.

[Papa Parse](https://www.papaparse.com/docs) uses `delimiter: ','`, `newline: '\r\n'`, `header: false`, `dynamicTyping: false`, and `skipEmptyLines: false`. It uses no transform callback. Parser errors become execution errors rather than partial successful results. Neither adapter removes an extra record after parsing to make a comparison pass.

The pinned versions are csv-parse **7.0.3 / 5.6.0** and Papa Parse **5.7.1 / 5.4.1**, checked against the npm registry on 2026-12-10. The [version matrix](../comparisons/version-matrix.md) identifies the tested artifacts. These packages are optional development dependencies, not production dependencies of bad-pattern-list.

## Observed differences

On the 12 cases, csv-parse 7.0.3 matches all expectations. Papa Parse 5.7.1 matches 10 and adds one empty record in each of the two final-CRLF cases. Both use the explicit settings above and produce no execution errors on the fixture set. The comparison retains the extra record instead of filtering it out. These observations describe this dialect and empty-record policy, not a general ranking of CSV parsers.

## Using the result

Declare the delimiter, record separator, header, empty-record, and type-conversion policies at the import boundary. Keep null-looking strings distinct from empty values unless a separate application schema explicitly converts them. Keep identifiers as text before numeric conversion can lose precision.

A parsed cell containing `=1+1` is ordinary text in this comparison. Opening that cell in spreadsheet software is a separate operation that can interpret expressions. Correct CSV parsing does not establish safe spreadsheet export.

The rule pages explain [quoted fields](../rules/csv.quoted-fields.md), [string preservation](../rules/csv.preserve-field-text.md), and [record terminators](../rules/csv.record-terminator.md). Each page shows actual input, expectation, and measured output. A difference describes this configured dialect, not every CSV use case.
