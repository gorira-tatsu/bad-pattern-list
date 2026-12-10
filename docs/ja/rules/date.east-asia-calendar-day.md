# 東アジアの過去の日付にも当時の規則を使う

`date.east-asia-calendar-day` · official

## なぜ必要か

近年のケースで時計を変更しない地域でも、過去には夏時間を実施していることがあります。昔の記録に現在の固定オフセットを当てはめると、表す瞬間がずれます。上海・香港・台北のケースは、歴史的な切り替え日と近年の通常の日を組み合わせています。

## 実装するときの注意

現地日時はタイムゾーンIDと日付の両方から解釈します。過去の期待値には版を特定した資料を使い、現在の規則を遡って適用しません。このテストは正午から翌日の正午までを測り、重複・欠落する現地時刻の解決は扱いません。当時の通知はその歴史的区間の根拠であり、現行法の説明ではありません。[東アジアの根拠資料](../../evidence/date-regions.md)を参照してください。

## 具体例

`date.cn-historical-spring` は `Asia/Shanghai` の `"1987-04-11T12:00:00"` から暦の1日を加え、`23` 時間を期待します。引用した1987年の規則でオフセットが1時間進むためです。常にUTC+08:00とすれば、誤って24になります。

## 検証する条件

Advance one local calendar day in the specified East Asian zone and measure elapsed hours using the fixture-specific historical or modern offset rules.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: CN, HK, TW, JP.
- 操作: `calendar-day-hours`.
- ルール改訂: 1
- 期間・版（原文）: Shanghai: selected 1987 and 2024 dates; Hong Kong and Taipei: selected 1979 and 2024 dates; Tokyo: selected 2024 date. All use tzdb 2024b.

- Historical daylight-saving notices do not establish current law.
- The region label is not a substitute for the exact timezone and date.
- Noon endpoints avoid ambiguity; evidence does not cover every historical interval.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [date.cn-historical-spring](../../../cases/date-regions.json) | `"1987-04-11T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.cn-historical-autumn](../../../cases/date-regions.json) | `"1987-09-12T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.cn-year-boundary](../../../cases/date-regions.json) | `"2024-12-31T12:00:00"` | `{"kind":"equals","value":24}` |
| [date.hk-historical-spring](../../../cases/date-regions.json) | `"1979-05-12T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.hk-historical-autumn](../../../cases/date-regions.json) | `"1979-10-20T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.hk-year-boundary](../../../cases/date-regions.json) | `"2024-12-31T12:00:00"` | `{"kind":"equals","value":24}` |
| [date.tw-historical-spring](../../../cases/date-regions.json) | `"1979-06-30T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.tw-historical-autumn](../../../cases/date-regions.json) | `"1979-09-30T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.tw-year-boundary](../../../cases/date-regions.json) | `"2024-12-31T12:00:00"` | `{"kind":"equals","value":24}` |
| [date.tokyo-day](../../../cases/date.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":24}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 50 比較中、不一致 0 件・対象外 30 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  確認日 2026-12-10. Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official: Temporal.ZonedDateTime.add](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  確認日 2026-12-10. Date units preserve local calendar time; hour units advance elapsed time.
- [official: tzdb 2024b, asia: historical saving rules for Asia/Shanghai](https://github.com/eggert/tz/blob/2024b/asia#L448-L450)
  確認日 2026-12-10. The cited historical rules advance and reverse the offset by one hour.
- [official: tzdb 2024b, asia: Zone Asia/Shanghai](https://github.com/eggert/tz/blob/2024b/asia#L653-L655)
  確認日 2026-12-10. The zone selects the cited historical rule set with a base offset of UTC+08:00.
- [official: 1987 notice number 36, first paragraph](https://www.beijing.gov.cn/zhengce/zfwj/zfwj/bgtwj/201905/t20190523_73193.html)
  確認日 2026-12-10. The historical notice specifies one-hour advances on April 12 and reversals on September 13, 1987; it is not current law.
- [official: tzdb 2024b, asia: historical saving rules for Asia/Shanghai](https://github.com/eggert/tz/blob/2024b/asia#L448-L450)
  確認日 2026-12-10. The listed saving rules end before 2024.
- [official: tzdb 2024b, asia: Zone Asia/Shanghai](https://github.com/eggert/tz/blob/2024b/asia#L653-L655)
  確認日 2026-12-10. The final zone era has base offset UTC+08:00 and no active 2024 saving rule.
- [official: tzdb 2024b, asia: historical saving rules for Asia/Hong_Kong](https://github.com/eggert/tz/blob/2024b/asia#L844-L845)
  確認日 2026-12-10. The cited historical rules advance and reverse the offset by one hour.
- [official: tzdb 2024b, asia: Zone Asia/Hong_Kong](https://github.com/eggert/tz/blob/2024b/asia#L848-L853)
  確認日 2026-12-10. The zone selects the cited historical rule set with a base offset of UTC+08:00.
- [official: Hong Kong Summer Time, 1979 and 1980-to-present rows](https://www.hko.gov.hk/en/gts/time/Summertime.htm)
  確認日 2026-12-10. The official table lists May 13 to October 21 for 1979 and no summer time from 1980; the shift is one hour.
- [official: tzdb 2024b, asia: historical saving rules for Asia/Hong_Kong](https://github.com/eggert/tz/blob/2024b/asia#L844-L845)
  確認日 2026-12-10. The listed saving rules end before 2024.
- [official: tzdb 2024b, asia: Zone Asia/Hong_Kong](https://github.com/eggert/tz/blob/2024b/asia#L848-L853)
  確認日 2026-12-10. The final zone era has base offset UTC+08:00 and no active 2024 saving rule.
- [official: tzdb 2024b, asia: historical saving rules for Asia/Taipei](https://github.com/eggert/tz/blob/2024b/asia#L973-L974)
  確認日 2026-12-10. The cited historical rules advance and reverse the offset by one hour.
- [official: tzdb 2024b, asia: Zone Asia/Taipei](https://github.com/eggert/tz/blob/2024b/asia#L978-L981)
  確認日 2026-12-10. The zone selects the cited historical rule set with a base offset of UTC+08:00.
- [official: Summer-time history table, printed page 168: 1979 row and explanatory note](https://www-ws.gov.taipei/Download.ashx?icon=..pdf&n=5aSP5Luk5pmC6ZaT77yI5pel5YWJ56%2BA57SE5pmC6ZaT77yJ5LiA6Ka96KGoLnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvNDM5L3JlbGZpbGUvNDc1NTcvNzk3MDY5OS81ZWVmNjk5ZC0xYjFlLTQyYTYtODg3Yy1kZGJkZTEwM2NiMGIucGRm)
  確認日 2026-12-10. The 1979 interval is July 1 through September 30, with a one-hour advance and reversal after the interval.
- [official: tzdb 2024b, asia: historical saving rules for Asia/Taipei](https://github.com/eggert/tz/blob/2024b/asia#L973-L974)
  確認日 2026-12-10. The listed saving rules end before 2024.
- [official: tzdb 2024b, asia: Zone Asia/Taipei](https://github.com/eggert/tz/blob/2024b/asia#L978-L981)
  確認日 2026-12-10. The final zone era has base offset UTC+08:00 and no active 2024 saving rule.
- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  確認日 2026-12-10. validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official: Temporal.ZonedDateTime.add: calendar and time arithmetic](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  確認日 2026-12-10. Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [official: tzdb 2024b: Japan rules and Asia/Tokyo](https://github.com/eggert/tz/blob/2024b/asia#L2141-L2148)
  確認日 2026-12-10. Tokyo has base UTC+09:00; the listed Japan daylight-saving rules end in 1951, so the 2024 fixture has no offset change.

[ルール一覧](index.md) · [検証結果](../results.md)
