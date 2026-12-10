# Measure historical and modern East Asian calendar days

`date.east-asia-calendar-day` · official

Advance one local calendar day in the specified East Asian zone and measure elapsed hours using the fixture-specific historical or modern offset rules.

## Scope

- Countries/territories: CN, HK, TW, JP.
- Operations: `calendar-day-hours`.
- Period or edition: Shanghai: selected 1987 and 2024 dates; Hong Kong and Taipei: selected 1979 and 2024 dates; Tokyo: selected 2024 date. All use tzdb 2024b.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- Historical daylight-saving notices do not establish current law.
- The region label is not a substitute for the exact timezone and date.
- Noon endpoints avoid ambiguity; evidence does not cover every historical interval.

## Evidence

- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  Accessed 2026-12-10. Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official: Temporal.ZonedDateTime.add](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  Accessed 2026-12-10. Date units preserve local calendar time; hour units advance elapsed time.
- [official: tzdb 2024b, asia: historical saving rules for Asia/Shanghai](https://github.com/eggert/tz/blob/2024b/asia#L448-L450)
  Accessed 2026-12-10. The cited historical rules advance and reverse the offset by one hour.
- [official: tzdb 2024b, asia: Zone Asia/Shanghai](https://github.com/eggert/tz/blob/2024b/asia#L653-L655)
  Accessed 2026-12-10. The zone selects the cited historical rule set with a base offset of UTC+08:00.
- [official: 1987 notice number 36, first paragraph](https://www.beijing.gov.cn/zhengce/zfwj/zfwj/bgtwj/201905/t20190523_73193.html)
  Accessed 2026-12-10. The historical notice specifies one-hour advances on April 12 and reversals on September 13, 1987; it is not current law.
- [official: tzdb 2024b, asia: historical saving rules for Asia/Shanghai](https://github.com/eggert/tz/blob/2024b/asia#L448-L450)
  Accessed 2026-12-10. The listed saving rules end before 2024.
- [official: tzdb 2024b, asia: Zone Asia/Shanghai](https://github.com/eggert/tz/blob/2024b/asia#L653-L655)
  Accessed 2026-12-10. The final zone era has base offset UTC+08:00 and no active 2024 saving rule.
- [official: tzdb 2024b, asia: historical saving rules for Asia/Hong_Kong](https://github.com/eggert/tz/blob/2024b/asia#L844-L845)
  Accessed 2026-12-10. The cited historical rules advance and reverse the offset by one hour.
- [official: tzdb 2024b, asia: Zone Asia/Hong_Kong](https://github.com/eggert/tz/blob/2024b/asia#L848-L853)
  Accessed 2026-12-10. The zone selects the cited historical rule set with a base offset of UTC+08:00.
- [official: Hong Kong Summer Time, 1979 and 1980-to-present rows](https://www.hko.gov.hk/en/gts/time/Summertime.htm)
  Accessed 2026-12-10. The official table lists May 13 to October 21 for 1979 and no summer time from 1980; the shift is one hour.
- [official: tzdb 2024b, asia: historical saving rules for Asia/Hong_Kong](https://github.com/eggert/tz/blob/2024b/asia#L844-L845)
  Accessed 2026-12-10. The listed saving rules end before 2024.
- [official: tzdb 2024b, asia: Zone Asia/Hong_Kong](https://github.com/eggert/tz/blob/2024b/asia#L848-L853)
  Accessed 2026-12-10. The final zone era has base offset UTC+08:00 and no active 2024 saving rule.
- [official: tzdb 2024b, asia: historical saving rules for Asia/Taipei](https://github.com/eggert/tz/blob/2024b/asia#L973-L974)
  Accessed 2026-12-10. The cited historical rules advance and reverse the offset by one hour.
- [official: tzdb 2024b, asia: Zone Asia/Taipei](https://github.com/eggert/tz/blob/2024b/asia#L978-L981)
  Accessed 2026-12-10. The zone selects the cited historical rule set with a base offset of UTC+08:00.
- [official: Summer-time history table, printed page 168: 1979 row and explanatory note](https://www-ws.gov.taipei/Download.ashx?icon=..pdf&n=5aSP5Luk5pmC6ZaT77yI5pel5YWJ56%2BA57SE5pmC6ZaT77yJ5LiA6Ka96KGoLnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvNDM5L3JlbGZpbGUvNDc1NTcvNzk3MDY5OS81ZWVmNjk5ZC0xYjFlLTQyYTYtODg3Yy1kZGJkZTEwM2NiMGIucGRm)
  Accessed 2026-12-10. The 1979 interval is July 1 through September 30, with a one-hour advance and reversal after the interval.
- [official: tzdb 2024b, asia: historical saving rules for Asia/Taipei](https://github.com/eggert/tz/blob/2024b/asia#L973-L974)
  Accessed 2026-12-10. The listed saving rules end before 2024.
- [official: tzdb 2024b, asia: Zone Asia/Taipei](https://github.com/eggert/tz/blob/2024b/asia#L978-L981)
  Accessed 2026-12-10. The final zone era has base offset UTC+08:00 and no active 2024 saving rule.
- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  Accessed 2026-12-10. validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official: Temporal.ZonedDateTime.add: calendar and time arithmetic](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  Accessed 2026-12-10. Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [official: tzdb 2024b: Japan rules and Asia/Tokyo](https://github.com/eggert/tz/blob/2024b/asia#L2141-L2148)
  Accessed 2026-12-10. Tokyo has base UTC+09:00; the listed Japan daylight-saving rules end in 1951, so the 2024 fixture has no offset change.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [date.cn-historical-spring](../../cases/date-regions.json) | CN | calendar-day-hours |
| [date.cn-historical-autumn](../../cases/date-regions.json) | CN | calendar-day-hours |
| [date.cn-year-boundary](../../cases/date-regions.json) | CN | calendar-day-hours |
| [date.hk-historical-spring](../../cases/date-regions.json) | HK | calendar-day-hours |
| [date.hk-historical-autumn](../../cases/date-regions.json) | HK | calendar-day-hours |
| [date.hk-year-boundary](../../cases/date-regions.json) | HK | calendar-day-hours |
| [date.tw-historical-spring](../../cases/date-regions.json) | TW | calendar-day-hours |
| [date.tw-historical-autumn](../../cases/date-regions.json) | TW | calendar-day-hours |
| [date.tw-year-boundary](../../cases/date-regions.json) | TW | calendar-day-hours |
| [date.tokyo-day](../../cases/date.json) | JP | calendar-day-hours |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
