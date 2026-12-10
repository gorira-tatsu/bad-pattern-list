## Why this matters

A Japanese corporate number has 13 digits. The 12-digit company registration number is its base for registered companies, not an interchangeable identifier. Numeric parsing can conceal an extra zero or whitespace before validation.

## What to do

Keep the value as a string. Check its raw shape, then apply the NTA formula to the 12-digit base. Use a separate registry lookup when you need to establish assignment, name, address, or status. Do not infer those facts from a check digit.

## Read the example

`identifier.jp-official-example` uses the NTA worked example `8700110005901`. Its base is `700110005901` and its check digit is `8`. Removing the first digit fails `identifier.jp-registration-number`. The synthetic `identifier.jp-zero-base` has check digit `9` and passes the arithmetic contract, but this suite makes no claim that it identifies a real entity.
