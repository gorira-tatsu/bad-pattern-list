# Account for Lord Howe half-hour transitions

`date.lord-howe-calendar-day` · official

Advance one local calendar day in Australia/Lord_Howe and account for the selected 30-minute offset increase when measuring elapsed hours.

## Scope

- Countries/territories: AU.
- Operations: `calendar-day-hours`.
- Period or edition: October 5-6, 2024, using tzdb 2024b LH rules.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- The half-hour transition is specific to the cited zone and interval, not every Australian zone.
- The selected noon endpoints do not exercise disambiguation.

## Evidence

- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  Accessed 2026-12-10. validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official: Temporal.ZonedDateTime.add: calendar and time arithmetic](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  Accessed 2026-12-10. Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [official: tzdb 2024b: LH rules and Australia/Lord_Howe](https://github.com/eggert/tz/blob/2024b/australasia#L208-L213)
  Accessed 2026-12-10. Lord Howe uses UTC+10:30 plus 30 minutes of daylight saving from the first Sunday in October: October 6 in 2024.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [date.half-hour-dst](../../cases/date.json) | AU | calendar-day-hours |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
