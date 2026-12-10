# Measure a UTC calendar day

`date.utc-calendar-day` · standard

Advance one calendar date at the same UTC time and measure 24 elapsed hours in the ECMAScript time model.

## Scope

- Countries/territories: geographically general.
- Operations: `calendar-day-hours`.
- Period or edition: ECMA-262 time model as accessed 2026-12-10; selected December 31, 2024 interval.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- ECMAScript omits leap seconds.
- This rule is for UTC and must not be generalized to every local timezone.

## Evidence

- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  Accessed 2026-12-10. validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official: Temporal.ZonedDateTime.add: calendar and time arithmetic](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  Accessed 2026-12-10. Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [standard: ECMA-262: Time Values and Time Range](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-time-values-and-time-range)
  Accessed 2026-12-10. ECMAScript time models days with 86,400 seconds and omits leap seconds; UTC has no daylight-saving offset transition.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [date.utc-day](../../cases/date.json) | general | calendar-day-hours |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
