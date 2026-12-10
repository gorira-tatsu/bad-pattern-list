# 書式と暦の両方で日付を検証する

`date.full-date-gregorian` · policy

## なぜ必要か

`YYYY-MM-DD` の形でも、存在する日付とは限りません。数字の並びだけを確認すると2月30日を通し、日付を作るAPIによっては範囲外の値を翌月の日付へ補正します。逆に、多様なISO形式を受け付けるAPIは、日付だけの欄に時刻付きの値を通すことがあります。

## 実装するときの注意

選んだ書式とグレゴリオ暦上の妥当性を両方確認します。年0、5桁以上の年、前後の空白を受け付けるかも明示します。このルールは年4桁、月2桁、日2桁を要求します。他の書式を拒むのはこの操作の方針であり、あらゆる用途で無効という意味ではありません。[日付の根拠資料](../../evidence/date.md)に書式とうるう年の説明があります。

## 具体例

`date.boundary-feb-30` は `"2024-02-30"` を入力し、`false` を期待します。2024年はうるう年でも、2月は29日までです。3月の日付へ自動的に直す処理は、入力を検証せず変更しています。

## 検証する条件

Accept exactly the four-digit year, two-digit month, and two-digit day full-date grammar with valid proleptic Gregorian calendar fields.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `validate-date`.
- ルール改訂: 1
- 期間・版（原文）: RFC 3339 (July 2002), sections 5.6-5.7 and Appendix C; version 1 project format selection.

- A bare date is not a complete RFC 3339 timestamp.
- Rejecting expanded years, timestamps, slash notation, or surrounding spaces is this operation contract, not a judgment about every ISO 8601 format.
- Year zero uses the proleptic Gregorian convention.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [date.boundary-day-zero](../../../cases/date-boundaries.json) | `"2024-01-00"` | `{"kind":"equals","value":false}` |
| [date.boundary-day-one](../../../cases/date-boundaries.json) | `"2024-01-01"` | `{"kind":"equals","value":true}` |
| [date.boundary-day-31](../../../cases/date-boundaries.json) | `"2024-01-31"` | `{"kind":"equals","value":true}` |
| [date.boundary-day-32](../../../cases/date-boundaries.json) | `"2024-01-32"` | `{"kind":"equals","value":false}` |
| [date.boundary-month-zero](../../../cases/date-boundaries.json) | `"2024-00-01"` | `{"kind":"equals","value":false}` |
| [date.boundary-month-12](../../../cases/date-boundaries.json) | `"2024-12-01"` | `{"kind":"equals","value":true}` |
| [date.boundary-feb-28](../../../cases/date-boundaries.json) | `"2023-02-28"` | `{"kind":"equals","value":true}` |
| [date.boundary-feb-30](../../../cases/date-boundaries.json) | `"2024-02-30"` | `{"kind":"equals","value":false}` |
| [date.boundary-year-0000](../../../cases/date-boundaries.json) | `"0000-02-29"` | `{"kind":"equals","value":true}` |
| [date.boundary-year-9999](../../../cases/date-boundaries.json) | `"9999-12-31"` | `{"kind":"equals","value":true}` |
| [date.boundary-year-five-digits](../../../cases/date-boundaries.json) | `"10000-01-01"` | `{"kind":"equals","value":false}` |
| [date.boundary-year-negative](../../../cases/date-boundaries.json) | `"-0001-01-01"` | `{"kind":"equals","value":false}` |
| [date.boundary-missing-zero](../../../cases/date-boundaries.json) | `"2024-1-01"` | `{"kind":"equals","value":false}` |
| [date.boundary-trailing-space](../../../cases/date-boundaries.json) | `"2024-01-01 "` | `{"kind":"equals","value":false}` |
| [date.boundary-timestamp-in-date](../../../cases/date-boundaries.json) | `"2024-01-01T00:00:00Z"` | `{"kind":"equals","value":false}` |
| [date.leap-2024](../../../cases/date.json) | `"2024-02-29"` | `{"kind":"equals","value":true}` |
| [date.not-leap-2023](../../../cases/date.json) | `"2023-02-29"` | `{"kind":"equals","value":false}` |
| [date.century-1900](../../../cases/date.json) | `"1900-02-29"` | `{"kind":"equals","value":false}` |
| [date.century-2000](../../../cases/date.json) | `"2000-02-29"` | `{"kind":"equals","value":true}` |
| [date.april-31](../../../cases/date.json) | `"2024-04-31"` | `{"kind":"equals","value":false}` |
| [date.month-13](../../../cases/date.json) | `"2024-13-01"` | `{"kind":"equals","value":false}` |
| [date.ambiguous-slashes](../../../cases/date.json) | `"03/04/2024"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 110 比較中、不一致 1 件・対象外 0 件でした。

| サンプル | ライブラリ | 期待値 | 実際の値 |
| --- | --- | --- | --- |
| date.boundary-year-0000 | dayjs | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |

このルールで受け付けない入力の例:

- [date.boundary-day-zero](../../../cases/date-boundaries.json): `"2024-01-00"` → `false`
- [date.boundary-day-32](../../../cases/date-boundaries.json): `"2024-01-32"` → `false`
- [date.boundary-month-zero](../../../cases/date-boundaries.json): `"2024-00-01"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [standard: RFC 3339 sections 5.6-5.7 and Appendix C](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)
  確認日 2026-12-10. The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.
- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  確認日 2026-12-10. validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [standard: Section 2: Gregorian calendar; Appendix C: leap years](https://www.rfc-editor.org/rfc/rfc3339.html#section-2)
  確認日 2026-12-10. A Gregorian leap year is divisible by four, except centuries must also be divisible by 400.
- [standard: Section 5.7: Restrictions](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.7)
  確認日 2026-12-10. The month table limits April to 30 days and February to 28 or 29 according to leap-year status.
- [standard: Section 5.6: full-date, date-month, date-mday](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)
  確認日 2026-12-10. full-date uses four-digit year, hyphen, two-digit month, hyphen, two-digit day; month range is 01 through 12.

[ルール一覧](index.md) · [検証結果](../results.md)
