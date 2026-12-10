# CSVの引用符内の区切り文字を保持する

`csv.quoted-fields` · policy

## なぜ必要か

カンマや改行はフィールドの中にも書けます。解析前にカンマや改行で分割すると、データと区切りを区別できなくなります。引用符内の引用符は2つ重ねて書きます。

## 実装するときの注意

区切り文字と改行形式を指定できるCSVパーサーを使います。引用符を外した後のフィールド内容を保持し、解析前に引用符や改行を削除しないでください。

## 具体例

`csv.quoted-comma` の `"a,b",c` は `[["a,b","c"]]` になります。`csv.embedded-crlf` は最初のフィールドの中にCRLFを保持します。`csv.escaped-quote` の `"a""b",c` は、最初のフィールドに `a"b` を持ちます。RFC 4180の第2節5〜7項が根拠です。

## 検証する条件

Preserve commas and CRLF inside quoted fields and decode doubled quotes as one literal quote.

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
| [csv.quoted-comma](../../../cases/csv.json) | `"\"a,b\",c"` | `{"kind":"equals","value":"[[\"a,b\",\"c\"]]"}` |
| [csv.escaped-quote](../../../cases/csv.json) | `"\"a\"\"b\",c"` | `{"kind":"equals","value":"[[\"a\\\"b\",\"c\"]]"}` |
| [csv.embedded-crlf](../../../cases/csv.json) | `"\"a\r\nb\",c"` | `{"kind":"equals","value":"[[\"a\\r\\nb\",\"c\"]]"}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 6 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [guidance: RFC 4180 section 2, points 5-7 and escaped production](https://www.rfc-editor.org/rfc/rfc4180.html#section-2)
  確認日 2026-12-10. Double quotes enclose fields containing commas or CRLF. A literal quote inside a quoted field is doubled.
  資料の版: RFC 4180, October 2005 (Informational)
- [policy: String-table contract, revision 1](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md)
  確認日 2026-12-10. Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.
  資料の版: Project rfc4180-table contract revision 1

[ルール一覧](index.md) · [検証結果](../results.md)
