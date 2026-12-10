# 末尾の改行と空レコードを区別する

`csv.record-terminator` · policy

## なぜ必要か

最後の改行を空レコードと数えるかどうかで、CSVパーサーの行数が変わることがあります。意図しない空行は、空のデータ登録や入力エラーの原因になります。

## 実装するときの注意

末尾の改行と空レコードの扱いを決めます。このプロファイルにはヘッダーがなく、最後のCRLFは最終レコードの終端として扱います。比較では結果の空行を後から削除せず、設定したパーサーの動作との差をそのまま示します。

## 具体例

`csv.final-crlf` は `a,b` の後にCRLFを持ち、`[["a","b"]]` を期待します。`csv.two-records-final-crlf` も期待するのは2レコードです。RFC 4180の第2節2項は最終レコードの改行を任意としています。空ファイルや途中の空レコードの扱いは、このケースから一般化しません。

## 検証する条件

Parse all records as data with no header. A single optional final CRLF terminates the last record without adding an empty record.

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
| [csv.two-records](../../../cases/csv.json) | `"a,b\r\nc,d"` | `{"kind":"equals","value":"[[\"a\",\"b\"],[\"c\",\"d\"]]"}` |
| [csv.final-crlf](../../../cases/csv.json) | `"a,b\r\n"` | `{"kind":"equals","value":"[[\"a\",\"b\"]]"}` |
| [csv.two-records-final-crlf](../../../cases/csv.json) | `"a,b\r\nc,d\r\n"` | `{"kind":"equals","value":"[[\"a\",\"b\"],[\"c\",\"d\"]]"}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 6 比較中、不一致 2 件・対象外 0 件でした。

| サンプル | ライブラリ | 期待値 | 実際の値 |
| --- | --- | --- | --- |
| csv.final-crlf | papaparse | `{"kind":"equals","value":"[[\"a\",\"b\"]]"}` | `{"kind":"value","value":"[[\"a\",\"b\"],[\"\"]]"}` |
| csv.two-records-final-crlf | papaparse | `{"kind":"equals","value":"[[\"a\",\"b\"],[\"c\",\"d\"]]"}` | `{"kind":"value","value":"[[\"a\",\"b\"],[\"c\",\"d\"],[\"\"]]"}` |

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [guidance: RFC 4180 section 2, points 1-3 and file production](https://www.rfc-editor.org/rfc/rfc4180.html#section-2)
  確認日 2026-12-10. Records use CRLF. The last record can have an ending line break. A header is optional, and the project profile declares that no header is present.
  資料の版: RFC 4180, October 2005 (Informational)
- [policy: String-table contract, revision 1](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/csv.md)
  確認日 2026-12-10. Parse comma-delimited CRLF CSV without a header or type conversion. Keep each field as a string. Treat one final CRLF as a terminator, not an extra blank record.
  資料の版: Project rfc4180-table contract revision 1

[ルール一覧](index.md) · [検証結果](../results.md)
