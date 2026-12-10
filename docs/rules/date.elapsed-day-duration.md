# Add 24 elapsed hours

`date.elapsed-day-duration` · official

## Why this matters

A deadline “24 hours from now” and a meeting “at the same time tomorrow” do not always end at the same instant. Across a daylight-saving change, calendar arithmetic preserves the local hour while elapsed-time arithmetic preserves the duration. Using the wrong operation can move a timeout or shift a scheduled appointment.

## What to do

Choose the unit from the requirement: add hours for a fixed elapsed duration, and add a calendar day for the next local date. Retain the timezone when showing the result to the user. Do not infer correctness merely because an ordinary day gives 24 in both implementations. Pair elapsed-time tests with transition-day calendar tests. See the [regional date examples](../evidence/date-regions.md).

## Read the example

`date.de-spring-elapsed` starts at `"2024-03-30T12:00:00"` in `Europe/Berlin` and expects `24` elapsed hours after adding 24 hours. The next day's local clock reads 13:00 because the interval crosses the spring transition. Returning 23 would implement the neighboring calendar-day contract instead.

## Contract

Add 24 elapsed hours and report the elapsed duration as 24 hours, even when the local clock crosses a timezone transition.

## Scope and limits

- Countries/territories: general.
- Operations: `elapsed-day-hours`.
- Rule revision: 1
- Period or edition: Selected historical 2024 fixtures; Temporal add semantics as accessed 2026-12-10.

- This does not promise the same local hour on the next calendar date.
- The fixtures do not exercise leap-second time scales.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [date.de-spring-elapsed](../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":24}` |
| [date.ca-toronto-spring-elapsed](../../cases/date-regions.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":24}` |
| [date.spring-elapsed](../../cases/date.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":24}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 15 comparisons: 0 mismatches and 9 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  Accessed 2026-12-10. Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official: Temporal.ZonedDateTime.add](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  Accessed 2026-12-10. Date units preserve local calendar time; hour units advance elapsed time.
- [standard: Directive 2000/84/EC, Articles 1-3](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084)
  Accessed 2026-12-10. One-hour summer-time shifts use the last Sundays of March and October.
- [official: tzdb 2024b, europe: Rule EU](https://github.com/eggert/tz/blob/2024b/europe#L568-L569)
  Accessed 2026-12-10. The 2024 transitions occur March 31 and October 27 at 01:00 UTC.
- [official: tzdb 2024b, europe: Zone Europe/Berlin](https://github.com/eggert/tz/blob/2024b/europe#L1536-L1540)
  Accessed 2026-12-10. This zone uses the cited rule set during 2024.
- [official: tzdb 2024b, northamerica: Rule Canada, from 2007](https://github.com/eggert/tz/blob/2024b/northamerica#L1378-L1379)
  Accessed 2026-12-10. For 2024, transition dates are March 10 and November 3 with one-hour changes.
- [official: tzdb 2024b, northamerica: Zone America/Toronto](https://github.com/eggert/tz/blob/2024b/northamerica#L1712-L1717)
  Accessed 2026-12-10. The zone selects Canada rules for 2024; its standard offset is -05:00.
- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  Accessed 2026-12-10. validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official: Temporal.ZonedDateTime.add: calendar and time arithmetic](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  Accessed 2026-12-10. Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [official: tzdb 2024b: US rules (lines 185–186); America/New_York (lines 338–343)](https://github.com/eggert/tz/blob/2024b/northamerica#L185-L186)
  Accessed 2026-12-10. New York uses base UTC−05:00 and US rules: advance one hour on March 10, 2024; restore standard time on November 3, 2024.

[All rules](index.md) · [Understand the results](../results.md)
