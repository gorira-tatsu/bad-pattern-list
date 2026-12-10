# 32ビット境界を越えてepochミリ秒を保持する

`date.epoch-milliseconds` · standard

## なぜ必要か

Unix epochから数える方式自体に、2038年で止まる制約はありません。問題は秒数を符号付き32ビット整数へ入れる箇所にあります。JavaScriptの日付で表せても、ビット演算、データベースの列、ネイティブAPIで値が巻き戻る可能性があります。64ビットOS上で動くだけでは、すべての受け渡しが64ビットとは限りません。

## 実装するときの注意

秒とミリ秒の単位を明示し、秒数を `| 0` で32ビットへ変換しません。ライブラリでの変換と、保存・外部サービスへの送信は分けて検証します。このルールはJavaScriptで有限のミリ秒値へ変換する検証であり、OSの時計やネイティブの `time_t` ABIを実行するものではありません。[epochの説明](../../evidence/epoch.md)で範囲を確認できます。

## 具体例

`date.epoch-2038-after` は `"2038-01-19T03:14:08Z"` を `2147483648000` ミリ秒へ変換します。秒単位では符号付き32ビットの上限を1超えます。負の値が返れば、入力の正しい解釈ではなく値の巻き戻りです。

## 検証する条件

Convert an explicit-offset ISO instant to its exact finite Unix-epoch millisecond count without signed or unsigned 32-bit wrapping.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `epoch-milliseconds`.
- ルール改訂: 1
- 期間・版（原文）: ECMA-262 2024 time-value contract; synthetic boundary instants in 1901, 1970, 2038 and 2106.

- This operation requires an explicit offset; the date context timeZone does not override the instant.
- The fixtures use whole seconds and do not test leap seconds, submillisecond precision or the maximum ECMAScript time range.
- JavaScript conversion tests do not test a native time_t ABI, OS clock, database column, serialization format or external service.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [date.epoch-epoch-zero](../../../cases/date-epoch.json) | `"1970-01-01T00:00:00Z"` | `{"kind":"equals","value":0}` |
| [date.epoch-2038-before](../../../cases/date-epoch.json) | `"2038-01-19T03:14:06Z"` | `{"kind":"equals","value":2147483646000}` |
| [date.epoch-2038-at](../../../cases/date-epoch.json) | `"2038-01-19T03:14:07Z"` | `{"kind":"equals","value":2147483647000}` |
| [date.epoch-2038-after](../../../cases/date-epoch.json) | `"2038-01-19T03:14:08Z"` | `{"kind":"equals","value":2147483648000}` |
| [date.epoch-1901-before](../../../cases/date-epoch.json) | `"1901-12-13T20:45:51Z"` | `{"kind":"equals","value":-2147483649000}` |
| [date.epoch-1901-at](../../../cases/date-epoch.json) | `"1901-12-13T20:45:52Z"` | `{"kind":"equals","value":-2147483648000}` |
| [date.epoch-1901-after](../../../cases/date-epoch.json) | `"1901-12-13T20:45:53Z"` | `{"kind":"equals","value":-2147483647000}` |
| [date.epoch-2106-before](../../../cases/date-epoch.json) | `"2106-02-07T06:28:14Z"` | `{"kind":"equals","value":4294967294000}` |
| [date.epoch-2106-at](../../../cases/date-epoch.json) | `"2106-02-07T06:28:15Z"` | `{"kind":"equals","value":4294967295000}` |
| [date.epoch-2106-after](../../../cases/date-epoch.json) | `"2106-02-07T06:28:16Z"` | `{"kind":"equals","value":4294967296000}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 50 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [standard: ECMA-262 2024 section 21.4.1.1 Time Values and Time Range](https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-time-values-and-time-range)
  確認日 2026-12-10. Time values count integer milliseconds from 1970-01-01T00:00:00Z, ignore leap seconds, and range from -8640000000000000 to 8640000000000000.
- [official: DESCRIPTION and ERRORS (EOVERFLOW)](https://man7.org/linux/man-pages/man2/time.2.html)
  確認日 2026-12-10. time() counts epoch seconds. A 32-bit time_t ABI overflows at 2038-01-19 03:14:08 UTC even when running on a 64-bit kernel; this is an ABI boundary, not an inherent limit of epoch counting.
- [official: Constructor; epochMilliseconds property](https://tc39.es/proposal-temporal/docs/instant.html)
  確認日 2026-12-10. Temporal.Instant supports 100 million days on either side of the epoch and exposes integer epoch milliseconds. These fixtures use exact whole seconds, avoiding submillisecond truncation.

[ルール一覧](index.md) · [検証結果](../results.md)
