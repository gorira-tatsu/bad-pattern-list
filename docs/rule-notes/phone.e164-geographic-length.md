## Why this matters

A database field that accepts arbitrarily long digit strings can preserve malformed international numbers without noticing. The cited E.164 geographic-number contract has a 15-digit maximum covering the country code and national significant number together. Counting only the subscriber component misses that boundary.

## What to do

Count significant decimal digits after interpreting allowed field separators; the leading + is notation rather than a digit. Enforce the international maximum alongside the relevant national rules. Do not infer that a value is valid merely because it fits within 15 digits: country-specific prefix and length constraints still matter, and assignment requires different evidence.

## Read the example

`phone.overlong-international` supplies `+44207946001812345`, which contains 17 digits after the +, and expects false. It intentionally exceeds the limit without relying on a disputed or changing calling-code allocation. The expected false means rejection under this validation contract, not an ownership or live-network lookup.
