## Why this matters

Even code that handles 23-hour and 25-hour days can assume too much. A daylight-saving change need not be exactly one hour. On the selected Lord Howe transition, the offset changes by 30 minutes, so a local calendar day measures a fractional number of elapsed hours. Rounding to a whole hour hides the failure.

## What to do

Use the timezone's actual offset transition rather than a Boolean “DST is on” flag or a hard-coded one-hour adjustment. Preserve sufficient precision when computing the difference between instants. This rule is specific to `Australia/Lord_Howe` and the cited 2024 interval; it should not be applied to all Australian locations. See the [date evidence](../evidence/date.md).

## Read the example

`date.half-hour-dst` starts at `"2024-10-05T12:00:00"` in `Australia/Lord_Howe`. Advancing to the same local hour on October 6 expects `23.5` elapsed hours. Returning 23 or 24 fails the rule, even though both values may appear plausible in a whole-hour-only implementation.
