# Measure a UTC calendar day

`date.utc-calendar-day` · standard

## Why this matters

UTC provides a useful control case for calendar arithmetic. If a UTC noon-to-noon interval changes length at a year boundary, the problem is not a daylight-saving transition. However, passing this simple case does not establish that the same implementation handles local timezones correctly. JavaScript's time model also omits leap seconds, which is part of what the expectation means.

## What to do

Use a UTC case alongside local transition cases to distinguish calendar rollover errors from timezone errors. Keep the timezone explicit instead of relying on the process's default. Do not extend this expectation to every civil-time day or to a time scale that accounts for leap seconds. The [date evidence](../evidence/date.md) describes the selected ECMAScript model.

## Read the example

`date.utc-day` starts at `"2024-12-31T12:00:00"` in `UTC`. Moving to noon on January 1, 2025 expects `24` elapsed hours. The month and year change, but the UTC offset does not.

## Contract

Advance one calendar date at the same UTC time and measure 24 elapsed hours in the ECMAScript time model.

## Scope and limits

- Countries/territories: general.
- Operations: `calendar-day-hours`.
- Rule revision: 1
- Period or edition: ECMA-262 time model as accessed 2026-12-10; selected December 31, 2024 interval.

- ECMAScript omits leap seconds.
- This rule is for UTC and must not be generalized to every local timezone.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [date.utc-day](../../cases/date.json) | `"2024-12-31T12:00:00"` | `{"kind":"equals","value":24}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 5 comparisons: 0 mismatches and 2 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  Accessed 2026-12-10. validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official: Temporal.ZonedDateTime.add: calendar and time arithmetic](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  Accessed 2026-12-10. Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [standard: ECMA-262: Time Values and Time Range](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-time-values-and-time-range)
  Accessed 2026-12-10. ECMAScript time models days with 86,400 seconds and omits leap seconds; UTC has no daylight-saving offset transition.

[All rules](index.md) · [Understand the results](../results.md)
