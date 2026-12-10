## Why this matters

Rounding “down” can mean truncation or mathematical floor in different APIs. Those operations disagree on negative values.

## What to do

Use the selected mode's definition, not its informal name. This rule uses `down` to mean discarding digits toward zero. The native adapter reports this mode as unsupported because `toFixed` does not offer it.

## Read the example

`decimal.round-negative-truncate` maps `-1.239` to `-1.23` at two fractional places. Rounding toward negative infinity would produce `-1.24`, which violates this contract. `decimal.round-positive-truncate` maps `1.239` to `1.23`.
