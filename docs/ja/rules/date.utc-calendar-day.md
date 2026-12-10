# UTCの暦の1日を基準として測る

`date.utc-calendar-day` · standard

## なぜ必要か

UTCは暦の計算を確認するための基準になります。年をまたぐ正午から正午までのUTCの区間が変わるなら、夏時間以外の原因があります。ただし、この単純なケースに通るだけでは、各地のタイムゾーンを正しく扱えるとは言えません。JavaScriptの時間モデルがうるう秒を数えないことも期待値の前提です。

## 実装するときの注意

UTCのケースと現地の切り替え日のケースを組み合わせ、年月日の繰り上がりとタイムゾーンの問題を切り分けます。実行環境の既定値に頼らず、UTCを明示します。この期待値をあらゆる現地の日や、うるう秒を数える時間尺度へ広げないでください。[日付の根拠資料](../../evidence/date.md)で採用したモデルを説明しています。

## 具体例

`date.utc-day` は `UTC` の `"2024-12-31T12:00:00"` から、2025年1月1日の正午へ進みます。期待値は `24` 時間です。月と年は変わりますが、UTCとの差は変わりません。

## 検証する条件

Advance one calendar date at the same UTC time and measure 24 elapsed hours in the ECMAScript time model.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `calendar-day-hours`.
- ルール改訂: 1
- 期間・版（原文）: ECMA-262 time model as accessed 2026-12-10; selected December 31, 2024 interval.

- ECMAScript omits leap seconds.
- This rule is for UTC and must not be generalized to every local timezone.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [date.utc-day](../../../cases/date.json) | `"2024-12-31T12:00:00"` | `{"kind":"equals","value":24}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 5 比較中、不一致 0 件・対象外 2 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  確認日 2026-12-10. validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official: Temporal.ZonedDateTime.add: calendar and time arithmetic](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  確認日 2026-12-10. Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [standard: ECMA-262: Time Values and Time Range](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-time-values-and-time-range)
  確認日 2026-12-10. ECMAScript time models days with 86,400 seconds and omits leap seconds; UTC has no daylight-saving offset transition.

[ルール一覧](index.md) · [検証結果](../results.md)
