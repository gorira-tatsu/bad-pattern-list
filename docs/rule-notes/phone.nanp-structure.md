## Why this matters

Ten digits alone do not make a conventional US or Canadian number valid. The NANP structure also restricts the first digit of the area code and exchange code to 2–9. A length-only regular expression accepts values that violate those component rules.

## What to do

Validate the country-specific components as well as the total length, using maintained numbering metadata rather than treating +1 as a US-only hint. Keep the area-code and exchange-code boundaries separate so a regression reveals which part was missed. This rule does not cover emergency short codes or every special dialing service.

## Read the example

`phone.ca-invalid-exchange` supplies `+16131550100` and expects false. After +1, area code 613 is followed by exchange 155; the exchange begins with a prohibited 1 even though ten national digits are present. False means structural rejection under this contract. Passing these checks would still not establish subscriber assignment, ownership, or reachability.
