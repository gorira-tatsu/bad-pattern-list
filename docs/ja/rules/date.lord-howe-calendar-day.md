# ロードハウ島の30分の切り替えを扱う

`date.lord-howe-calendar-day` · official

## なぜ必要か

23時間の日と25時間の日に対応していても、十分とは限りません。夏時間による変更は必ずしも1時間ではありません。対象のロードハウ島の切り替えは30分なので、暦の1日は端数を含む時間数になります。整数時間への丸めは、この誤りを隠します。

## 実装するときの注意

夏時間の有無だけを示す真偽値や固定の1時間補正ではなく、タイムゾーンの実際のオフセット変更を使います。瞬間どうしの差を計算するときは、必要な精度を残します。このルールは `Australia/Lord_Howe` の対象の2024年区間に限られ、豪州全体に適用するものではありません。[日付の根拠資料](../../evidence/date.md)も参照してください。

## 具体例

`date.half-hour-dst` は `Australia/Lord_Howe` の `"2024-10-05T12:00:00"` から、翌6日の同じ現地時刻へ進みます。期待値は `23.5` 時間です。23や24は一見もっともらしくても、このルールには一致しません。

## 検証する条件

Advance one local calendar day in Australia/Lord_Howe and account for the selected 30-minute offset increase when measuring elapsed hours.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: AU.
- 操作: `calendar-day-hours`.
- ルール改訂: 1
- 期間・版（原文）: October 5-6, 2024, using tzdb 2024b LH rules.

- The half-hour transition is specific to the cited zone and interval, not every Australian zone.
- The selected noon endpoints do not exercise disambiguation.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [date.half-hour-dst](../../../cases/date.json) | `"2024-10-05T12:00:00"` | `{"kind":"equals","value":23.5}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 5 比較中、不一致 0 件・対象外 3 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  確認日 2026-12-10. validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official: Temporal.ZonedDateTime.add: calendar and time arithmetic](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  確認日 2026-12-10. Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [official: tzdb 2024b: LH rules and Australia/Lord_Howe](https://github.com/eggert/tz/blob/2024b/australasia#L208-L213)
  確認日 2026-12-10. Lord Howe uses UTC+10:30 plus 30 minutes of daylight saving from the first Sunday in October: October 6 in 2024.

[ルール一覧](index.md) · [検証結果](../results.md)
