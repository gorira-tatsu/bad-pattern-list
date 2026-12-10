## Why this matters

“Round to nearest” does not decide an exact tie. It also does not say whether the input represents an exact decimal value or an already rounded binary Number.

## What to do

Specify the number of fractional places and the tie-breaking mode. `half-up` chooses away from zero at a tie. `half-even` chooses the nearest result with an even retained digit. Keep these arithmetic choices separate from legal or product rules.

## Read the example

`decimal.round-negative-half-up` maps `-2.5` to `-3`. `decimal.round-negative-even-lower` maps the same value to `-2`. `decimal.round-positive-1005` expects `1.01` at two places because the input is the exact decimal `1.005`. Native `toFixed` instead operates on its binary approximation.
