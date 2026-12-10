# 欧州の現地時刻で翌日までの長さを求める

`date.eu-calendar-day` · official

## なぜ必要か

86,400秒を加えることと、現地の暦で翌日に進むことは同じとは限りません。対象の春の切り替えでは経過時間が1時間短くなり、秋は1時間長くなります。国だけでも場所は特定できません。スペインのケースでは、マドリードとカナリア諸島を別のタイムゾーンIDで扱います。

## 実装するときの注意

毎日の現地予定では、目的のIANAタイムゾーンで暦の日を1日加え、その前後の瞬間から経過時間を求めます。タイムゾーンデータの版と対象日を記録します。ここでの根拠は2024年の選択した日付に対応し、将来のあらゆる予定を保証しません。正午を使うため、曖昧な時刻の解決は検証対象外です。[欧州の根拠資料](../../evidence/date-regions.md)を参照してください。

## 具体例

`date.de-spring` は `Europe/Berlin` の `"2024-03-30T12:00:00"` から、翌31日の正午へ進みます。期待する経過時間は `23` です。時計上の時刻を保つ一方で、UTCとの差が変わります。

## 検証する条件

Advance to the same local time on the next calendar date in the selected European zone, then measure elapsed hours using the cited offsets.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: DE, FR, IT, ES, NL, IE.
- 操作: `calendar-day-hours`.
- ルール改訂: 1
- 期間・版（原文）: Selected 2024 dates; tzdb 2024b and Directive 2000/84/EC Articles 1-3.

- The directive establishes seasonal timing, not each zone base offset.
- Only the listed zones and dates are covered; a country may contain multiple zones.
- Noon endpoints avoid ambiguity; parser disambiguation is outside these cases.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [date.de-spring](../../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.de-autumn](../../../cases/date-regions.json) | `"2024-10-26T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.fr-spring](../../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.fr-autumn](../../../cases/date-regions.json) | `"2024-10-26T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.it-spring](../../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.it-autumn](../../../cases/date-regions.json) | `"2024-10-26T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.es-spring](../../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.es-autumn](../../../cases/date-regions.json) | `"2024-10-26T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.nl-spring](../../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.nl-autumn](../../../cases/date-regions.json) | `"2024-10-26T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.ie-spring](../../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":23}` |
| [date.ie-autumn](../../../cases/date-regions.json) | `"2024-10-26T12:00:00"` | `{"kind":"equals","value":25}` |
| [date.es-canary-spring](../../../cases/date-regions.json) | `"2024-03-30T12:00:00"` | `{"kind":"equals","value":23}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 65 比較中、不一致 0 件・対象外 39 件でした。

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
- [official: tzdb 2024b, europe: Zone Europe/Paris](https://github.com/eggert/tz/blob/2024b/europe#L1438-L1447)
  確認日 2026-12-10. This zone uses the cited rule set during 2024.
- [official: tzdb 2024b, europe: Zone Europe/Rome](https://github.com/eggert/tz/blob/2024b/europe#L1774-L1779)
  確認日 2026-12-10. This zone uses the cited rule set during 2024.
- [official: tzdb 2024b, europe: Zone Europe/Madrid](https://github.com/eggert/tz/blob/2024b/europe#L3588-L3591)
  確認日 2026-12-10. This zone uses the cited rule set during 2024.
- [official: tzdb 2024b, europe: Zone Europe/Brussels](https://github.com/eggert/tz/blob/2024b/europe#L944-L952)
  確認日 2026-12-10. This zone uses the cited rule set during 2024.
- [official: tzdb 2024b, backward: Link Europe/Brussels Europe/Amsterdam](https://github.com/eggert/tz/blob/2024b/backward#L228)
  確認日 2026-12-10. The distribution links Amsterdam to Brussels for post-1970 rules.
- [official: tzdb 2024b, europe: Rule Eire and Zone Europe/Dublin](https://github.com/eggert/tz/blob/2024b/europe#L526-L547)
  確認日 2026-12-10. Winter uses a negative saving relative to the one-hour base offset; total offsets still change by one hour.
- [official: tzdb 2024b, europe: Zone Europe/Dublin](https://github.com/eggert/tz/blob/2024b/europe#L526-L547)
  確認日 2026-12-10. This zone uses the cited rule set during 2024.
- [official: tzdb 2024b, europe: Zone Atlantic/Canary](https://github.com/eggert/tz/blob/2024b/europe#L3601-L3605)
  確認日 2026-12-10. The Canary zone has base offset zero and follows EU saving rules in 2024.

[ルール一覧](index.md) · [検証結果](../results.md)
