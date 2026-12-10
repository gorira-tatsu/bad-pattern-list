# Measure historical and modern East Asian calendar days

`date.east-asia-calendar-day` · official

## Why this matters

A location that does not change clocks in a modern fixture may still have historical daylight-saving transitions. Applying a present-day fixed offset to an old record can shift the represented instant. The Shanghai, Hong Kong, and Taipei cases deliberately combine historical transition dates with modern ordinary-day examples so that one cannot stand in for the other.

## What to do

Interpret a local datetime using both its timezone ID and its date. Retain versioned timezone evidence for historical expectations instead of applying today's rule backward. These tests measure noon-to-noon calendar arithmetic and do not test how a parser resolves repeated or missing local times. Historical notices support the identified historical interval, not current law. See the [East Asian source map](../evidence/date-regions.md).

## Read the example

`date.cn-historical-spring` starts at `"1987-04-11T12:00:00"` in `Asia/Shanghai` and expects `23` elapsed hours after one local calendar day. The cited 1987 transition advances the offset by one hour. Using a permanently fixed UTC+08:00 offset would incorrectly yield 24.

## Contract

Advance one local calendar day in the specified East Asian zone and measure elapsed hours using the fixture-specific historical or modern offset rules.

## Scope and limits

- Countries/territories: CN, HK, TW, JP.
- Operations: `calendar-day-hours`.
- Rule revision: 1
- Period or edition: Shanghai: selected 1987 and 2024 dates; Hong Kong and Taipei: selected 1979 and 2024 dates; Tokyo: selected 2024 date. All use tzdb 2024b.

- Historical daylight-saving notices do not establish current law.
- The region label is not a substitute for the exact timezone and date.
- Noon endpoints avoid ambiguity; evidence does not cover every historical interval.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [date.cn-historical-spring](../../cases/date-regions.json) | `"1987-04-11T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.cn-historical-autumn](../../cases/date-regions.json) | `"1987-09-12T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.cn-year-boundary](../../cases/date-regions.json) | `"2024-12-31T12:00:00"` | `{"kind":"equals","value":24}` |
| [date.hk-historical-spring](../../cases/date-regions.json) | `"1979-05-12T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.hk-historical-autumn](../../cases/date-regions.json) | `"1979-10-20T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.hk-year-boundary](../../cases/date-regions.json) | `"2024-12-31T12:00:00"` | `{"kind":"equals","value":24}` |
| [date.tw-historical-spring](../../cases/date-regions.json) | `"1979-06-30T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.tw-historical-autumn](../../cases/date-regions.json) | `"1979-09-30T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.tw-year-boundary](../../cases/date-regions.json) | `"2024-12-31T12:00:00"` | `{"kind":"equals","value":24}` |
| [date.tokyo-day](../../cases/date.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":24}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 50 comparisons: 0 mismatches and 30 unsupported results.

No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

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

[All rules](index.md) · [Understand the results](../results.md)
