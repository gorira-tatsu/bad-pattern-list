## Why this matters

Adding 86,400 seconds is not always the same as moving to tomorrow's local date. The selected European spring transition removes an hour from the elapsed interval; the autumn transition adds one. A country code alone is also insufficient: the Spanish fixtures distinguish Madrid from the Canary Islands with explicit timezone IDs.

## What to do

For a local daily schedule, add one calendar day in the intended IANA timezone, then compare the resulting instants. Record the timezone data version and the dates being tested. These fixtures use 2024 rules; their sources should not be interpreted as a promise about every future schedule. Noon endpoints avoid the separate question of resolving an ambiguous local clock reading. See the [European source map](../evidence/date-regions.md).

## Read the example

`date.de-spring` starts at `"2024-03-30T12:00:00"` in `Europe/Berlin`. Advancing to noon on March 31 expects `23` elapsed hours. The wall clock keeps the same hour while its UTC offset changes.
