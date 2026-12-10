## Why this matters

An optional final line break can produce different row counts in CSV parsers. An unexpected empty row can become a blank database record or cause validation errors.

## What to do

Declare how final terminators and empty records are handled. This profile has no header and treats one final CRLF as the terminator of the last record. The adapters retain their configured outputs so a difference is visible rather than silently removing rows.

## Read the example

`csv.final-crlf` supplies `a,b` followed by CRLF and expects `[["a","b"]]`. `csv.two-records-final-crlf` expects two records, not three. RFC 4180 section 2 point 2 permits the last record to end with a line break. The corpus does not generalize this choice to empty files or blank interior records.
