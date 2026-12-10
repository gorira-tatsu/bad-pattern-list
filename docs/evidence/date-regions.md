# Regional date and timezone evidence

The 30 cases in `cases/date-regions.json` exercise historical calendar-day and elapsed-day boundaries in eleven country or territory contexts. Each case includes exact source sections, access date, expected hours, and the two endpoint offsets. This is selected regional coverage, not complete coverage of a country, every timezone, or every historical date.

All sources below were opened on 2026-12-10. Timezone expectations are pinned to **tzdb 2024b**. The installed library runtime may use another release; reports record its ICU and timezone versions. Changing future law does not silently change the dates these fixtures describe.

## Contract and derivation

The [existing date contract](date.md#project-policy) advances one local calendar day, or exactly 24 elapsed hours. [Temporal.ZonedDateTime.add](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add) documents the distinction between date and time units. For noon-to-noon calendar increments, elapsed hours equal `24 - (next offset - starting offset)`, with offsets expressed in hours.

Endpoints are noon, away from the selected repeated or missing local times. These fixtures cross transitions but do not test how a parser resolves an ambiguous time. The Toronto and Berlin elapsed-hour counterparts finish at a different local hour while still measuring 24 hours.

Expected values were derived from the cited offset rules before running the JavaScript adapters. A separate check compiled the cited tzdb source with `zic`, loaded those compiled files using Python `zoneinfo.ZoneInfo.from_file`, and subtracted UTC endpoints. All 30 expected values matched that check. This independently exercises the arithmetic implementation, while sharing the intentionally pinned reference data.

## Source map

| Region | Source and exact section | What it supports |
| --- | --- | --- |
| DE, FR, IT, ES, NL, IE | [Directive 2000/84/EC, Articles 1–3](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084) | One-hour seasonal shifts on the last Sundays of March and October. Local base offsets come from the zone records, not this directive. |
| DE, FR, IT, ES, NL | [tzdb EU rules](https://github.com/eggert/tz/blob/2024b/europe#L568-L569), plus each fixture's zone record | The 2024 transitions are March 31 and October 27. |
| IE | [tzdb Eire rules and Dublin](https://github.com/eggert/tz/blob/2024b/europe#L526-L547) | Negative winter saving relative to the one-hour base offset. Test total offsets, not an assumption that DST saving must be positive. |
| NL | [Amsterdam compatibility link](https://github.com/eggert/tz/blob/2024b/backward#L228), [Brussels zone](https://github.com/eggert/tz/blob/2024b/europe#L944-L952) | The distribution uses shared post-1970 rules. This is not a claim that Dutch and Belgian historical timekeeping always matched. |
| ES | [Madrid](https://github.com/eggert/tz/blob/2024b/europe#L3588-L3591), [Canary Islands](https://github.com/eggert/tz/blob/2024b/europe#L3601-L3605) | Two explicit zone identifiers within one country; do not replace them with a single country-derived timezone. |
| CA | [Canada rules](https://github.com/eggert/tz/blob/2024b/northamerica#L1378-L1379), [Toronto](https://github.com/eggert/tz/blob/2024b/northamerica#L1712-L1717), [St Johns](https://github.com/eggert/tz/blob/2024b/northamerica#L1442-L1449), [Regina](https://github.com/eggert/tz/blob/2024b/northamerica#L1858-L1860) | Selected 2024 transitions; Newfoundland has a half-hour base offset, while Regina has no transition on the selected day. |
| US | [Phoenix](https://github.com/eggert/tz/blob/2024b/northamerica#L810-L816) | Fixed UTC−07:00 for the selected 2024 interval. This does not describe all Arizona communities. |
| CN | [Beijing government historical notice, 1987 No. 36, first paragraph](https://www.beijing.gov.cn/zhengce/zfwj/zfwj/bgtwj/201905/t20190523_73193.html), [tzdb PRC rules](https://github.com/eggert/tz/blob/2024b/asia#L448-L450), [Shanghai](https://github.com/eggert/tz/blob/2024b/asia#L653-L655) | One-hour changes on April 12 and September 13, 1987. The official notice is marked no longer effective; use it only for the historical fixtures. |
| HK | [Hong Kong Observatory, Summer Time, 1979 and 1980-to-present rows](https://www.hko.gov.hk/en/gts/time/Summertime.htm), [tzdb HK rules](https://github.com/eggert/tz/blob/2024b/asia#L844-L845), [Hong Kong zone](https://github.com/eggert/tz/blob/2024b/asia#L848-L853) | The 1979 interval runs May 13 to October 21 with a one-hour change. The 2024 fixture has no seasonal change. |
| TW | [Taipei government-hosted summer-time table, printed page 168, 1979 row and note](https://www-ws.gov.taipei/Download.ashx?icon=..pdf&n=5aSP5Luk5pmC6ZaT77yI5pel5YWJ56%2BA57SE5pmC6ZaT77yJ5LiA6Ka96KGoLnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvNDM5L3JlbGZpbGUvNDc1NTcvNzk3MDY5OS81ZWVmNjk5ZC0xYjFlLTQyYTYtODg3Yy1kZGJkZTEwM2NiMGIucGRm), [tzdb Taiwan rules](https://github.com/eggert/tz/blob/2024b/asia#L973-L974), [Taipei zone](https://github.com/eggert/tz/blob/2024b/asia#L978-L981) | Summer time from July 1 through September 30, 1979. Midnight transition instants come from tzdb; the official table corroborates dates and one-hour magnitude. |

The tz database is maintained reference data, not legislation. Government sources corroborate the identified facts; they do not establish every behavior of the chosen library. The historical table for Taiwan contains an inconsistent year label in a different row, so that row is not used.

A live [NRC Canada summary](https://www.cnrc.canada.ca/en/certifications-evaluations-standards/canadas-official-time/time-zones-daylight-saving-time), modified November 18, 2026, describes current provincial rules. Its transition-summary wording differs from the pinned 2024 rules. It is **not used to set these historical expectations**. This illustrates why access dates alone cannot replace effective dates and versioned data.

## Executable inventory

All start times are local noon. The expected result is elapsed hours.

| Case ID | Country/territory | Timezone | Local start date | Operation | Expected |
| --- | --- | --- | --- | --- | ---: |
| `date.de-spring` | DE | `Europe/Berlin` | `2024-03-30` | calendar-day-hours | 23 |
| `date.de-autumn` | DE | `Europe/Berlin` | `2024-10-26` | calendar-day-hours | 25 |
| `date.de-spring-elapsed` | DE | `Europe/Berlin` | `2024-03-30` | elapsed-day-hours | 24 |
| `date.fr-spring` | FR | `Europe/Paris` | `2024-03-30` | calendar-day-hours | 23 |
| `date.fr-autumn` | FR | `Europe/Paris` | `2024-10-26` | calendar-day-hours | 25 |
| `date.it-spring` | IT | `Europe/Rome` | `2024-03-30` | calendar-day-hours | 23 |
| `date.it-autumn` | IT | `Europe/Rome` | `2024-10-26` | calendar-day-hours | 25 |
| `date.es-spring` | ES | `Europe/Madrid` | `2024-03-30` | calendar-day-hours | 23 |
| `date.es-autumn` | ES | `Europe/Madrid` | `2024-10-26` | calendar-day-hours | 25 |
| `date.nl-spring` | NL | `Europe/Amsterdam` | `2024-03-30` | calendar-day-hours | 23 |
| `date.nl-autumn` | NL | `Europe/Amsterdam` | `2024-10-26` | calendar-day-hours | 25 |
| `date.ie-spring` | IE | `Europe/Dublin` | `2024-03-30` | calendar-day-hours | 23 |
| `date.ie-autumn` | IE | `Europe/Dublin` | `2024-10-26` | calendar-day-hours | 25 |
| `date.es-canary-spring` | ES | `Atlantic/Canary` | `2024-03-30` | calendar-day-hours | 23 |
| `date.ca-toronto-spring` | CA | `America/Toronto` | `2024-03-09` | calendar-day-hours | 23 |
| `date.ca-toronto-autumn` | CA | `America/Toronto` | `2024-11-02` | calendar-day-hours | 25 |
| `date.ca-toronto-spring-elapsed` | CA | `America/Toronto` | `2024-03-09` | elapsed-day-hours | 24 |
| `date.ca-st-johns-spring` | CA | `America/St_Johns` | `2024-03-09` | calendar-day-hours | 23 |
| `date.ca-st-johns-autumn` | CA | `America/St_Johns` | `2024-11-02` | calendar-day-hours | 25 |
| `date.ca-regina-no-dst` | CA | `America/Regina` | `2024-03-09` | calendar-day-hours | 24 |
| `date.us-phoenix-no-dst` | US | `America/Phoenix` | `2024-03-09` | calendar-day-hours | 24 |
| `date.cn-historical-spring` | CN | `Asia/Shanghai` | `1987-04-11` | calendar-day-hours | 23 |
| `date.cn-historical-autumn` | CN | `Asia/Shanghai` | `1987-09-12` | calendar-day-hours | 25 |
| `date.cn-year-boundary` | CN | `Asia/Shanghai` | `2024-12-31` | calendar-day-hours | 24 |
| `date.hk-historical-spring` | HK | `Asia/Hong_Kong` | `1979-05-12` | calendar-day-hours | 23 |
| `date.hk-historical-autumn` | HK | `Asia/Hong_Kong` | `1979-10-20` | calendar-day-hours | 25 |
| `date.hk-year-boundary` | HK | `Asia/Hong_Kong` | `2024-12-31` | calendar-day-hours | 24 |
| `date.tw-historical-spring` | TW | `Asia/Taipei` | `1979-06-30` | calendar-day-hours | 23 |
| `date.tw-historical-autumn` | TW | `Asia/Taipei` | `1979-09-30` | calendar-day-hours | 25 |
| `date.tw-year-boundary` | TW | `Asia/Taipei` | `2024-12-31` | calendar-day-hours | 24 |

## Limits and reproduction

The St Johns fixtures exercise arithmetic in a half-hour-offset zone. They do not directly assert its offset because the current operation returns a duration. Likewise, Canary and Madrid cases retain distinct zone identities without claiming that equal elapsed durations prove equal offsets.

Run the supported timezone comparisons:

```sh
node dist/cli.js run cases/date-regions.json --adapter temporal,luxon --strict
```

The built-in `native-date` adapter intentionally reports all 30 cases as unsupported because it only implements UTC arithmetic. None of these inputs contains a real person's data. Geographic metadata describes the example location, not nationality.
