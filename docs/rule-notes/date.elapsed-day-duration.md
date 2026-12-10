## Why this matters

A deadline “24 hours from now” and a meeting “at the same time tomorrow” do not always end at the same instant. Across a daylight-saving change, calendar arithmetic preserves the local hour while elapsed-time arithmetic preserves the duration. Using the wrong operation can move a timeout or shift a scheduled appointment.

## What to do

Choose the unit from the requirement: add hours for a fixed elapsed duration, and add a calendar day for the next local date. Retain the timezone when showing the result to the user. Do not infer correctness merely because an ordinary day gives 24 in both implementations. Pair elapsed-time tests with transition-day calendar tests. See the [regional date examples](../evidence/date-regions.md).

## Read the example

`date.de-spring-elapsed` starts at `"2024-03-30T12:00:00"` in `Europe/Berlin` and expects `24` elapsed hours after adding 24 hours. The next day's local clock reads 13:00 because the interval crosses the spring transition. Returning 23 would implement the neighboring calendar-day contract instead.
