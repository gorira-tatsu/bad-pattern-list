# 1日分の経過時間を24時間として加える

`date.elapsed-day-duration` · official

## なぜ必要か

「今から24時間後」と「明日の同じ現地時刻」は、同じ瞬間になるとは限りません。夏時間の切り替えでは、暦による計算は現地時刻を保ち、経過時間による計算は時間の長さを保ちます。操作を取り違えると、有効期限や予約時刻がずれます。

## 実装するときの注意

一定時間後を求めるなら時間単位、翌日の同じ現地時刻を求めるなら暦の日単位で加算します。表示にはタイムゾーンも保持します。通常の日にどちらも24になっただけで、正しい実装とは判断しません。切り替え日の暦計算と対にして確認します。[地域別の日付の説明](../../evidence/date-regions.md)も参照してください。

## 具体例

`date.de-spring-elapsed` は `Europe/Berlin` の `"2024-03-30T12:00:00"` に24時間を加え、経過時間 `24` を期待します。春の切り替えをまたぐため、翌日の現地時刻は13時です。結果が23なら、ここで求めている経過時間ではなく、翌日の同じ時刻までの長さを計算しています。

## 検証する条件

Add 24 elapsed hours and report the elapsed duration as 24 hours, even when the local clock crosses a timezone transition.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `elapsed-day-hours`.
- ルール改訂: 1
- 期間・版（原文）: Selected historical 2024 fixtures; Temporal add semantics as accessed 2026-12-10.

- This does not promise the same local hour on the next calendar date.
- The fixtures do not exercise leap-second time scales.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [date.de-spring-elapsed](../../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":24}` |
| [date.ca-toronto-spring-elapsed](../../../cases/date-regions.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":24}` |
| [date.spring-elapsed](../../../cases/date.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":24}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 15 比較中、不一致 0 件・対象外 9 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  確認日 2026-12-10. Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official: Temporal.ZonedDateTime.add](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  確認日 2026-12-10. Date units preserve local calendar time; hour units advance elapsed time.
- [standard: Directive 2000/84/EC, Articles 1-3](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0084)
  確認日 2026-12-10. One-hour summer-time shifts use the last Sundays of March and October.
- [official: tzdb 2024b, europe: Rule EU](https://github.com/eggert/tz/blob/2024b/europe#L568-L569)
  確認日 2026-12-10. The 2024 transitions occur March 31 and October 27 at 01:00 UTC.
- [official: tzdb 2024b, europe: Zone Europe/Berlin](https://github.com/eggert/tz/blob/2024b/europe#L1536-L1540)
  確認日 2026-12-10. This zone uses the cited rule set during 2024.
- [official: tzdb 2024b, northamerica: Rule Canada, from 2007](https://github.com/eggert/tz/blob/2024b/northamerica#L1378-L1379)
  確認日 2026-12-10. For 2024, transition dates are March 10 and November 3 with one-hour changes.
- [official: tzdb 2024b, northamerica: Zone America/Toronto](https://github.com/eggert/tz/blob/2024b/northamerica#L1712-L1717)
  確認日 2026-12-10. The zone selects Canada rules for 2024; its standard offset is -05:00.
- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  確認日 2026-12-10. validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official: Temporal.ZonedDateTime.add: calendar and time arithmetic](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  確認日 2026-12-10. Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [official: tzdb 2024b: US rules (lines 185–186); America/New_York (lines 338–343)](https://github.com/eggert/tz/blob/2024b/northamerica#L185-L186)
  確認日 2026-12-10. New York uses base UTC−05:00 and US rules: advance one hour on March 10, 2024; restore standard time on November 3, 2024.

[ルール一覧](index.md) · [検証結果](../results.md)
