# Measure European local calendar days

`date.eu-calendar-day` · official

Advance to the same local time on the next calendar date in the selected European zone, then measure elapsed hours using the cited offsets.

## Scope

- Countries/territories: DE, FR, IT, ES, NL, IE.
- Operations: `calendar-day-hours`.
- Period or edition: Selected 2024 dates; tzdb 2024b and Directive 2000/84/EC Articles 1-3.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- The directive establishes seasonal timing, not each zone base offset.
- Only the listed zones and dates are covered; a country may contain multiple zones.
- Noon endpoints avoid ambiguity; parser disambiguation is outside these cases.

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
- [official: tzdb 2024b, europe: Zone Europe/Paris](https://github.com/eggert/tz/blob/2024b/europe#L1438-L1447)
  Accessed 2026-12-10. This zone uses the cited rule set during 2024.
- [official: tzdb 2024b, europe: Zone Europe/Rome](https://github.com/eggert/tz/blob/2024b/europe#L1774-L1779)
  Accessed 2026-12-10. This zone uses the cited rule set during 2024.
- [official: tzdb 2024b, europe: Zone Europe/Madrid](https://github.com/eggert/tz/blob/2024b/europe#L3588-L3591)
  Accessed 2026-12-10. This zone uses the cited rule set during 2024.
- [official: tzdb 2024b, europe: Zone Europe/Brussels](https://github.com/eggert/tz/blob/2024b/europe#L944-L952)
  Accessed 2026-12-10. This zone uses the cited rule set during 2024.
- [official: tzdb 2024b, backward: Link Europe/Brussels Europe/Amsterdam](https://github.com/eggert/tz/blob/2024b/backward#L228)
  Accessed 2026-12-10. The distribution links Amsterdam to Brussels for post-1970 rules.
- [official: tzdb 2024b, europe: Rule Eire and Zone Europe/Dublin](https://github.com/eggert/tz/blob/2024b/europe#L526-L547)
  Accessed 2026-12-10. Winter uses a negative saving relative to the one-hour base offset; total offsets still change by one hour.
- [official: tzdb 2024b, europe: Zone Europe/Dublin](https://github.com/eggert/tz/blob/2024b/europe#L526-L547)
  Accessed 2026-12-10. This zone uses the cited rule set during 2024.
- [official: tzdb 2024b, europe: Zone Atlantic/Canary](https://github.com/eggert/tz/blob/2024b/europe#L3601-L3605)
  Accessed 2026-12-10. The Canary zone has base offset zero and follows EU saving rules in 2024.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [date.de-spring](../../cases/date-regions.json) | DE | calendar-day-hours |
| [date.de-autumn](../../cases/date-regions.json) | DE | calendar-day-hours |
| [date.fr-spring](../../cases/date-regions.json) | FR | calendar-day-hours |
| [date.fr-autumn](../../cases/date-regions.json) | FR | calendar-day-hours |
| [date.it-spring](../../cases/date-regions.json) | IT | calendar-day-hours |
| [date.it-autumn](../../cases/date-regions.json) | IT | calendar-day-hours |
| [date.es-spring](../../cases/date-regions.json) | ES | calendar-day-hours |
| [date.es-autumn](../../cases/date-regions.json) | ES | calendar-day-hours |
| [date.nl-spring](../../cases/date-regions.json) | NL | calendar-day-hours |
| [date.nl-autumn](../../cases/date-regions.json) | NL | calendar-day-hours |
| [date.ie-spring](../../cases/date-regions.json) | IE | calendar-day-hours |
| [date.ie-autumn](../../cases/date-regions.json) | IE | calendar-day-hours |
| [date.es-canary-spring](../../cases/date-regions.json) | ES | calendar-day-hours |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
