# Add 24 elapsed hours

`date.elapsed-day-duration` · official

Add 24 elapsed hours and report the elapsed duration as 24 hours, even when the local clock crosses a timezone transition.

## Scope

- Countries/territories: geographically general.
- Operations: `elapsed-day-hours`.
- Period or edition: Selected historical 2024 fixtures; Temporal add semantics as accessed 2026-12-10.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- This does not promise the same local hour on the next calendar date.
- The fixtures do not exercise leap-second time scales.

## Evidence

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

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [date.de-spring-elapsed](../../cases/date-regions.json) | DE | elapsed-day-hours |
| [date.ca-toronto-spring-elapsed](../../cases/date-regions.json) | CA | elapsed-day-hours |
| [date.spring-elapsed](../../cases/date.json) | US | elapsed-day-hours |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
