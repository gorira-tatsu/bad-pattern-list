## Why this matters

Commas and line breaks can be part of a field. Splitting text on commas or line breaks before parsing destroys that distinction. A quote inside a quoted field is represented by two quotes.

## What to do

Use a CSV parser with an explicit delimiter and record separator. Preserve the field text after unquoting. Do not flatten embedded line breaks or remove quotation marks before parsing.

## Read the example

`csv.quoted-comma` turns `"a,b",c` into `[["a,b","c"]]`. `csv.embedded-crlf` keeps a CRLF within the first field. `csv.escaped-quote` decodes `"a""b",c` to a first field containing `a"b`. RFC 4180 section 2 points 5–7 explain these forms.
