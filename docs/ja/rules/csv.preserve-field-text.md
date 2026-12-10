# CSVの値を文字列として保持する

`csv.preserve-field-text` · policy

## なぜ必要か

CSVの構文だけでは、どのフィールドを数値やnullに変換するか決まりません。自動変換すると先頭のゼロや長いIDの桁を失ったり、Nullという名前を欠損値と扱ったりします。

## 実装するときの注意

業務のスキーマで型を決めるまで、フィールドは文字列として保持します。空白も残します。空文字を未入力とみなすかどうかは別に決めます。式のような文字列を読み取れることは、表計算ソフトで開いて安全であることを意味しません。

## 具体例

`csv.null-and-empty` は `NULL,,Null` を `[["NULL","","Null"]]` として読み取ります。3つとも異なる文字列です。`csv.leading-zeroes` は `007` を保持します。`csv.large-integer-text` はNumberを経由せず、長い整数の文字列をそのまま残します。

## 検証する条件

Return field strings without trimming, numeric or null conversion, or expression evaluation.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `parse-csv`.
- ルール改訂: 1
- 期間・版（原文）: Project rfc4180-table contract revision 1 adopted 2026-12-10; RFC 4180 October 2005 format reference.

- RFC 4180 is Informational and does not define every CSV dialect.
- This profile fixes comma delimiters, CRLF record separators, no header, and string values.
- No malformed CSV, streaming, character-set decoding, or spreadsheet-export security guarantee is tested.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [csv.leading-zeroes](../../../cases/csv.json) | `"007,00012"` | `{"kind":"equals","value":"[[\"007\",\"00012\"]]"}` |
| [csv.large-integer-text](../../../cases/csv.json) | `"9007199254740993,18446744073709551615"` | `{"kind":"equals","value":"[[\"9007199254740993\",\"18446744073709551615\"]]"}` |
| [csv.null-and-empty](../../../cases/csv.json) | `"NULL,,Null"` | `{"kind":"equals","value":"[[\"NULL\",\"\",\"Null\"]]"}` |
| [csv.spaces](../../../cases/csv.json) | `" a , b "` | `{"kind":"equals","value":"[[\" a \",\" b \"]]"}` |
| [csv.empty-quoted](../../../cases/csv.json) | `"\"\",x"` | `{"kind":"equals","value":"[[\"\",\"x\"]]"}` |
| [csv.formula-text](../../../cases/csv.json) | `"\"=1+1\",safe"` | `{"kind":"equals","value":"[[\"=1+1\",\"safe\"]]"}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 12 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [guidance: RFC 4180 section 2, point 4 and field production](https://www.rfc-editor.org/rfc/rfc4180.html#section-2)
  確認日 2026-12-10. Spaces belong to field content. The documented field grammar does not assign numbers, null values, or executable expressions.
  資料の版: RFC 4180, October 2005 (Informational)
- [policy: String-table contract, revision 1](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md)
  確認日 2026-12-10. Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.
  資料の版: Project rfc4180-table contract revision 1

[ルール一覧](index.md) · [検証結果](../results.md)
