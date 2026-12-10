# Measure European local calendar days

`date.eu-calendar-day` · official

## Why this matters

Adding 86,400 seconds is not always the same as moving to tomorrow's local date. The selected European spring transition removes an hour from the elapsed interval; the autumn transition adds one. A country code alone is also insufficient: the Spanish fixtures distinguish Madrid from the Canary Islands with explicit timezone IDs.

## What to do

For a local daily schedule, add one calendar day in the intended IANA timezone, then compare the resulting instants. Record the timezone data version and the dates being tested. These fixtures use 2024 rules; their sources should not be interpreted as a promise about every future schedule. Noon endpoints avoid the separate question of resolving an ambiguous local clock reading. See the [European source map](../evidence/date-regions.md).

## Read the example

`date.de-spring` starts at `"2024-03-30T12:00:00"` in `Europe/Berlin`. Advancing to noon on March 31 expects `23` elapsed hours. The wall clock keeps the same hour while its UTC offset changes.

## Contract

Advance to the same local time on the next calendar date in the selected European zone, then measure elapsed hours using the cited offsets.

## Scope and limits

- Countries/territories: DE, FR, IT, ES, NL, IE.
- Operations: `calendar-day-hours`.
- Rule revision: 1
- Period or edition: Selected 2024 dates; tzdb 2024b and Directive 2000/84/EC Articles 1-3.

- The directive establishes seasonal timing, not each zone base offset.
- Only the listed zones and dates are covered; a country may contain multiple zones.
- Noon endpoints avoid ambiguity; parser disambiguation is outside these cases.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [date.de-spring](../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.de-autumn](../../cases/date-regions.json) | `"2024-10-26T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.fr-spring](../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.fr-autumn](../../cases/date-regions.json) | `"2024-10-26T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.it-spring](../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.it-autumn](../../cases/date-regions.json) | `"2024-10-26T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.es-spring](../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.es-autumn](../../cases/date-regions.json) | `"2024-10-26T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.nl-spring](../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.nl-autumn](../../cases/date-regions.json) | `"2024-10-26T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.ie-spring](../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.ie-autumn](../../cases/date-regions.json) | `"2024-10-26T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.es-canary-spring](../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":23}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 65 comparisons: 0 mismatches and 39 unsupported results.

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

[All rules](index.md) · [Understand the results](../results.md)
