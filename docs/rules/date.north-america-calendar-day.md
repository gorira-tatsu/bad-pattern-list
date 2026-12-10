# Measure North American local calendar days

`date.north-america-calendar-day` · official

## Why this matters

A single “US time” or “Canadian time” rule cannot describe all locations. The selected Toronto interval crosses a daylight-saving transition, while the selected Regina and Phoenix intervals do not. St John's also demonstrates that a base UTC offset need not be an integer number of hours. Country-level shortcuts can therefore produce the wrong duration even when the calendar date is right.

## What to do

Keep the exact timezone ID with local schedules and use that zone's rules for the intended date. Distinguish adding a local calendar day from adding 24 elapsed hours. These cases cite a pinned timezone dataset and selected 2024 intervals; they are not a current-law inventory for either country. See the [North American evidence](../evidence/date-regions.md).

## Read the example

`date.ca-toronto-spring` supplies `"2024-03-09T12:00:00"` in `America/Toronto`. The same local hour on the next calendar date is `23` elapsed hours later. An unconditional multiplication of one day by 24 misses the offset change.

## Contract

Advance one local calendar day in the selected US or Canadian zone and measure elapsed hours from its cited offsets.

## Scope and limits

- Countries/territories: US, CA.
- Operations: `calendar-day-hours`.
- Rule revision: 1
- Period or edition: Selected 2024 dates from tzdb 2024b.

- Timezone reference data is not legislation or a current-law inventory.
- Regina and Phoenix examples do not imply that all Canadian or Arizona locations follow the same rule.
- Noon endpoints do not test ambiguous or nonexistent local-time parsing.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [date.ca-toronto-spring](../../cases/date-regions.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.ca-toronto-autumn](../../cases/date-regions.json) | `"2024-11-02T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.ca-st-johns-spring](../../cases/date-regions.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.ca-st-johns-autumn](../../cases/date-regions.json) | `"2024-11-02T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.ca-regina-no-dst](../../cases/date-regions.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":24}` |
| [date.us-phoenix-no-dst](../../cases/date-regions.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":24}` |
| [date.spring-day](../../cases/date.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.autumn-day](../../cases/date.json) | `"2024-11-02T12:00:00"` | `{"kind":"equals","value":25}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 40 comparisons: 0 mismatches and 24 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  Accessed 2026-12-10. Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official: Temporal.ZonedDateTime.add](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  Accessed 2026-12-10. Date units preserve local calendar time; hour units advance elapsed time.
- [official: tzdb 2024b, northamerica: Rule Canada, from 2007](https://github.com/eggert/tz/blob/2024b/northamerica#L1378-L1379)
  Accessed 2026-12-10. For 2024, transition dates are March 10 and November 3 with one-hour changes.
- [official: tzdb 2024b, northamerica: Zone America/Toronto](https://github.com/eggert/tz/blob/2024b/northamerica#L1712-L1717)
  Accessed 2026-12-10. The zone selects Canada rules for 2024; its standard offset is -05:00.
- [official: tzdb 2024b, northamerica: Zone America/St_Johns](https://github.com/eggert/tz/blob/2024b/northamerica#L1442-L1449)
  Accessed 2026-12-10. The zone selects Canada rules for 2024; its standard offset is -03:30, not an integer number of hours.
- [official: tzdb 2024b, northamerica: Zone America/Regina](https://github.com/eggert/tz/blob/2024b/northamerica#L1858-L1860)
  Accessed 2026-12-10. Regina has fixed UTC-06:00 from 1960 in this pinned dataset.
- [official: tzdb 2024b, northamerica: Zone America/Phoenix](https://github.com/eggert/tz/blob/2024b/northamerica#L810-L816)
  Accessed 2026-12-10. The final zone era uses fixed UTC-07:00 without saving rules.
- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  Accessed 2026-12-10. validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official: Temporal.ZonedDateTime.add: calendar and time arithmetic](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  Accessed 2026-12-10. Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [official: tzdb 2024b: US rules (lines 185–186); America/New_York (lines 338–343)](https://github.com/eggert/tz/blob/2024b/northamerica#L185-L186)
  Accessed 2026-12-10. New York uses base UTC−05:00 and US rules: advance one hour on March 10, 2024; restore standard time on November 3, 2024.

[All rules](index.md) · [Understand the results](../results.md)
