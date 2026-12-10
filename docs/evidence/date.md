# Date evidence

These 13 synthetic cases test a declared parsing and arithmetic contract. Source access date: 2026-12-10. Each fixture carries its own source links, sections, and explanation.

## Project policy

`validate-date` accepts the `full-date` production in [RFC 3339 §5.6](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) and rejects invalid calendar fields. A bare date is not a complete RFC 3339 timestamp. Rejecting slash-separated input is a format choice, not a judgment about localized date formats.

`calendar-day-hours` advances to the same local time on the next calendar date, then measures elapsed hours. `elapsed-day-hours` advances exactly 24 elapsed hours. This distinction follows [Temporal.ZonedDateTime.add](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add), whose date and time components use different arithmetic.

## Calendar cases

The leap-year rule comes from [RFC 3339 §2 and Appendix C](https://www.rfc-editor.org/rfc/rfc3339.html#section-2); month lengths come from [§5.7](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.7).

| Case ID | Rule applied | Expected |
| --- | --- | --- |
| `date.leap-2024` | Divisible by 4, not by 100 | `true` |
| `date.not-leap-2023` | Not divisible by 4 | `false` |
| `date.century-1900` | Divisible by 100, not by 400 | `false` |
| `date.century-2000` | Divisible by 400 | `true` |
| `date.april-31` | April ends on day 30 | `false` |
| `date.month-13` | §5.6 limits months to 01–12 | `false` |
| `date.ambiguous-slashes` | Selected §5.6 grammar uses year-month-day with hyphens | `false` |

## Time-zone cases

Offset evidence is pinned to **tzdb 2024b**. The [US rules](https://github.com/eggert/tz/blob/2024b/northamerica#L185-L186) and [New York zone](https://github.com/eggert/tz/blob/2024b/northamerica#L338-L343) put its 2024 transitions on March 10 and November 3. [Lord Howe rules](https://github.com/eggert/tz/blob/2024b/australasia#L208-L213) start a 30-minute advance on October 6. [Tokyo's rules](https://github.com/eggert/tz/blob/2024b/asia#L2141-L2148) have no 2024 transition.

| Case ID | Local interval or operation | Expected hours |
| --- | --- | --- |
| `date.spring-day` | New York March 9 noon −05:00 → March 10 noon −04:00 | 23 |
| `date.autumn-day` | New York November 2 noon −04:00 → November 3 noon −05:00 | 25 |
| `date.spring-elapsed` | New York March 9 noon + 24 elapsed hours → March 10 13:00 | 24 |
| `date.tokyo-day` | March 9 noon → March 10 noon, both +09:00 | 24 |
| `date.half-hour-dst` | Lord Howe October 5 noon +10:30 → October 6 noon +11:00 | 23.5 |
| `date.utc-day` | December 31 noon → January 1 noon, both UTC | 24 |

For a calendar increment, elapsed hours equal 24 minus the increase in UTC offset. The UTC case uses the [ECMAScript time model](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-time-values-and-time-range), which omits leap seconds.

## Limits

The tz database is maintained reference data, not a legal authority. These historical expectations use the cited release; a library's installed zone data may differ. Noon endpoints avoid skipped or repeated local times, so these cases do not evaluate disambiguation policies. The suite does not yet cover leap seconds, non-Gregorian calendars, or the entire supported year range. These examples are not a general library accuracy score.
