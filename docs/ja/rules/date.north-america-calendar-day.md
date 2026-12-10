# 米国・カナダの場所ごとの翌日を計算する

`date.north-america-calendar-day` · official

## なぜ必要か

「米国の時刻」「カナダの時刻」という一つのルールでは、すべての場所を表せません。対象のトロントの区間は夏時間へ移行しますが、レジャイナとフェニックスの対象区間には移行がありません。セントジョンズの基本オフセットは整数時間でもありません。国単位の近道では経過時間を誤ります。

## 実装するときの注意

現地の予定には正確なタイムゾーンIDを持ち、その日付の規則で計算します。暦の1日と経過時間の24時間を分けます。ケースは版を固定したタイムゾーンデータと2024年の選択した区間を根拠にしており、両国の現行法を網羅する資料ではありません。[北米の根拠資料](../../evidence/date-regions.md)を参照してください。

## 具体例

`date.ca-toronto-spring` は `America/Toronto` の `"2024-03-09T12:00:00"` を入力します。翌日の同じ現地時刻までの期待値は `23` 時間です。常に1日を24時間へ置き換える計算では、このオフセット変更を捉えられません。

## 検証する条件

Advance one local calendar day in the selected US or Canadian zone and measure elapsed hours from its cited offsets.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: US, CA.
- 操作: `calendar-day-hours`.
- ルール改訂: 1
- 期間・版（原文）: Selected 2024 dates from tzdb 2024b.

- Timezone reference data is not legislation or a current-law inventory.
- Regina and Phoenix examples do not imply that all Canadian or Arizona locations follow the same rule.
- Noon endpoints do not test ambiguous or nonexistent local-time parsing.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [date.ca-toronto-spring](../../../cases/date-regions.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.ca-toronto-autumn](../../../cases/date-regions.json) | `"2024-11-02T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.ca-st-johns-spring](../../../cases/date-regions.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.ca-st-johns-autumn](../../../cases/date-regions.json) | `"2024-11-02T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.ca-regina-no-dst](../../../cases/date-regions.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":24}` |
| [date.us-phoenix-no-dst](../../../cases/date-regions.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":24}` |
| [date.spring-day](../../../cases/date.json) | `"2024-03-09T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.autumn-day](../../../cases/date.json) | `"2024-11-02T12:00:00"` | `{"kind":"equals","value":25}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 40 比較中、不一致 0 件・対象外 24 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  確認日 2026-12-10. Advance one local calendar day or exactly 24 elapsed hours; measure elapsed hours.
- [official: Temporal.ZonedDateTime.add](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  確認日 2026-12-10. Date units preserve local calendar time; hour units advance elapsed time.
- [official: tzdb 2024b, northamerica: Rule Canada, from 2007](https://github.com/eggert/tz/blob/2024b/northamerica#L1378-L1379)
  確認日 2026-12-10. For 2024, transition dates are March 10 and November 3 with one-hour changes.
- [official: tzdb 2024b, northamerica: Zone America/Toronto](https://github.com/eggert/tz/blob/2024b/northamerica#L1712-L1717)
  確認日 2026-12-10. The zone selects Canada rules for 2024; its standard offset is -05:00.
- [official: tzdb 2024b, northamerica: Zone America/St_Johns](https://github.com/eggert/tz/blob/2024b/northamerica#L1442-L1449)
  確認日 2026-12-10. The zone selects Canada rules for 2024; its standard offset is -03:30, not an integer number of hours.
- [official: tzdb 2024b, northamerica: Zone America/Regina](https://github.com/eggert/tz/blob/2024b/northamerica#L1858-L1860)
  確認日 2026-12-10. Regina has fixed UTC-06:00 from 1960 in this pinned dataset.
- [official: tzdb 2024b, northamerica: Zone America/Phoenix](https://github.com/eggert/tz/blob/2024b/northamerica#L810-L816)
  確認日 2026-12-10. The final zone era uses fixed UTC-07:00 without saving rules.
- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  確認日 2026-12-10. validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [official: Temporal.ZonedDateTime.add: calendar and time arithmetic](https://tc39.es/proposal-temporal/docs/zoneddatetime.html#add)
  確認日 2026-12-10. Date duration components use calendar arithmetic; time components use elapsed time. Adding one day can differ from adding 24 hours.
- [official: tzdb 2024b: US rules (lines 185–186); America/New_York (lines 338–343)](https://github.com/eggert/tz/blob/2024b/northamerica#L185-L186)
  確認日 2026-12-10. New York uses base UTC−05:00 and US rules: advance one hour on March 10, 2024; restore standard time on November 3, 2024.

[ルール一覧](index.md) · [検証結果](../results.md)
