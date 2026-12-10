## Why this matters

CSV field syntax does not tell an importer which values are numbers or nulls. Automatic conversion can remove leading zeroes, round long identifiers, or treat the name Null as missing.

## What to do

Keep fields as strings until a separate application schema defines conversion. Preserve spaces. Decide explicitly whether empty text means an absent value. String parsing does not make formula-like cells safe to open in a spreadsheet.

## Read the example

`csv.null-and-empty` parses `NULL,,Null` as `[["NULL","","Null"]]`. These are three different strings. `csv.leading-zeroes` retains `007`; `csv.large-integer-text` retains every digit without passing through Number.
