## Why this matters

A date that looks like `YYYY-MM-DD` can still be impossible. A simple digit pattern accepts February 30, while some date constructors repair out-of-range fields instead of rejecting them. Conversely, an API that accepts many ISO representations may accept a timestamp where your field contract requires a date only.

## What to do

Check both the selected grammar and Gregorian calendar validity. Define whether year zero, expanded years, and surrounding whitespace belong in your contract. This rule deliberately requires four year digits and two digits for the month and day. Its rejection of other formats does not make those formats universally invalid. Keep a date-only value distinct from an instant with a timezone. The [date evidence](../evidence/date.md) explains the format choice and leap-year rule.

## Read the example

`date.boundary-feb-30` supplies `"2024-02-30"` and expects `false`. Although 2024 is a leap year, February still has only 29 days. A parser that silently returns a date in March has changed the input rather than validated it.
