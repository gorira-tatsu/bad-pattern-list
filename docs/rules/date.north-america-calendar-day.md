# Measure North American local calendar days

`date.north-america-calendar-day` · official

Advance one local calendar day in the selected US or Canadian zone and measure elapsed hours from its cited offsets.

## Scope

- Countries/territories: US, CA.
- Operations: `calendar-day-hours`.
- Period or edition: Selected 2024 dates from tzdb 2024b.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- Timezone reference data is not legislation or a current-law inventory.
- Regina and Phoenix examples do not imply that all Canadian or Arizona locations follow the same rule.
- Noon endpoints do not test ambiguous or nonexistent local-time parsing.

## Evidence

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

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [date.ca-toronto-spring](../../cases/date-regions.json) | CA | calendar-day-hours |
| [date.ca-toronto-autumn](../../cases/date-regions.json) | CA | calendar-day-hours |
| [date.ca-st-johns-spring](../../cases/date-regions.json) | CA | calendar-day-hours |
| [date.ca-st-johns-autumn](../../cases/date-regions.json) | CA | calendar-day-hours |
| [date.ca-regina-no-dst](../../cases/date-regions.json) | CA | calendar-day-hours |
| [date.us-phoenix-no-dst](../../cases/date-regions.json) | US | calendar-day-hours |
| [date.spring-day](../../cases/date.json) | US | calendar-day-hours |
| [date.autumn-day](../../cases/date.json) | US | calendar-day-hours |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
