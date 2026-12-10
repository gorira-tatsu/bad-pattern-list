# Account for Lord Howe half-hour transitions

`date.lord-howe-calendar-day` · official

## Why this matters

Even code that handles 23-hour and 25-hour days can assume too much. A daylight-saving change need not be exactly one hour. On the selected Lord Howe transition, the offset changes by 30 minutes, so a local calendar day measures a fractional number of elapsed hours. Rounding to a whole hour hides the failure.

## What to do

Use the timezone's actual offset transition rather than a Boolean “DST is on” flag or a hard-coded one-hour adjustment. Preserve sufficient precision when computing the difference between instants. This rule is specific to `Australia/Lord_Howe` and the cited 2024 interval; it should not be applied to all Australian locations. See the [date evidence](../evidence/date.md).

## Read the example

`date.half-hour-dst` starts at `"2024-10-05T12:00:00"` in `Australia/Lord_Howe`. Advancing to the same local hour on October 6 expects `23.5` elapsed hours. Returning 23 or 24 fails the rule, even though both values may appear plausible in a whole-hour-only implementation.

## Contract

Advance one local calendar day in Australia/Lord_Howe and account for the selected 30-minute offset increase when measuring elapsed hours.

## Scope and limits

- Countries/territories: AU.
- Operations: `calendar-day-hours`.
- Rule revision: 1
- Period or edition: October 5-6, 2024, using tzdb 2024b LH rules.

- The half-hour transition is specific to the cited zone and interval, not every Australian zone.
- The selected noon endpoints do not exercise disambiguation.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [date.half-hour-dst](../../cases/date.json) | `"2024-10-05T12:00:00"` | `{"kind":"equals","value":23.5}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 5 comparisons: 0 mismatches and 3 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  Accessed 2026-12-10. validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official: Temporal.ZonedDateTime.add: calendar and time arithmetic](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  Accessed 2026-12-10. Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [official: tzdb 2024b: LH rules and Australia/Lord_Howe](https://github.com/eggert/tz/blob/2024b/australasia#L208-L213)
  Accessed 2026-12-10. Lord Howe uses UTC+10:30 plus 30 minutes of daylight saving from the first Sunday in October: October 6 in 2024.

[All rules](index.md) · [Understand the results](../results.md)
