## Why this matters

A single “US time” or “Canadian time” rule cannot describe all locations. The selected Toronto interval crosses a daylight-saving transition, while the selected Regina and Phoenix intervals do not. St John's also demonstrates that a base UTC offset need not be an integer number of hours. Country-level shortcuts can therefore produce the wrong duration even when the calendar date is right.

## What to do

Keep the exact timezone ID with local schedules and use that zone's rules for the intended date. Distinguish adding a local calendar day from adding 24 elapsed hours. These cases cite a pinned timezone dataset and selected 2024 intervals; they are not a current-law inventory for either country. See the [North American evidence](../evidence/date-regions.md).

## Read the example

`date.ca-toronto-spring` supplies `"2024-03-09T12:00:00"` in `America/Toronto`. The same local hour on the next calendar date is `23` elapsed hours later. An unconditional multiplication of one day by 24 misses the offset change.
