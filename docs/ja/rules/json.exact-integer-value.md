# JSONの整数値を丸めずに保持する

`json.exact-integer-value` · policy

## なぜ必要か

JSONとして正しい整数でも、JavaScriptのNumberとして読み込むと桁が失われることがあります。その結果、別々のIDや連番が同じ値になってしまいます。RFC 8259は数値の精度制限を認めているため、このテストでは「整数を正確に保持する」という用途上の条件を別に定義しています。

## 実装するときの注意

IDを正確に受け渡す場合は文字列を使います。数値として計算する場合は、必要な桁数を保持できるパーサーと数値型を選びます。Numberで丸めた後にBigIntへ変換しても、失われた桁は戻りません。テストの期待値も文字列で保存します。この操作では負のゼロをゼロに揃え、小数・指数表記・配列・オブジェクトは対象にしません。

## 具体例

`json.integer-two53-after` は `9007199254740993` を読み、文字列 `"9007199254740993"` を期待します。標準のJSON解析では、その前の整数に丸められます。一方、`json.integer-two63` の `9223372036854775808` はNumberでも正確に表せます。アダプターは解析後の整数をBigInt経由で表示し、表示の仕方だけが違う場合を精度の不一致と数えないようにしています。直前・直後の整数も比較し、本当に桁が失われる境界を確認します。

## 検証する条件

Return the exact mathematical value of one bare JSON integer token as a canonical decimal string, including integers beyond binary64 precision. Render negative zero as zero.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `parse-integer`.
- ルール改訂: 1
- 期間・版（原文）: Project exact-integer contract revision 1, adopted 2026-12-10; RFC 8259 December 2017 supplies syntax and interoperability limits.

- This is an explicit application contract, not a claim that RFC 8259 requires arbitrary precision.
- Fractions, exponents, whitespace, composite JSON values, and signed-zero preservation are outside this operation.
- Results are strings so the report format cannot round the expected integer.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [json.integer-zero](../../../cases/json-integers.json) | `"0"` | `{"kind":"equals","value":"0"}` |
| [json.integer-negative-zero](../../../cases/json-integers.json) | `"-0"` | `{"kind":"equals","value":"0"}` |
| [json.integer-safe-before](../../../cases/json-integers.json) | `"9007199254740990"` | `{"kind":"equals","value":"9007199254740990"}` |
| [json.integer-safe-max](../../../cases/json-integers.json) | `"9007199254740991"` | `{"kind":"equals","value":"9007199254740991"}` |
| [json.integer-two53](../../../cases/json-integers.json) | `"9007199254740992"` | `{"kind":"equals","value":"9007199254740992"}` |
| [json.integer-two53-after](../../../cases/json-integers.json) | `"9007199254740993"` | `{"kind":"equals","value":"9007199254740993"}` |
| [json.integer-two53-plus-two](../../../cases/json-integers.json) | `"9007199254740994"` | `{"kind":"equals","value":"9007199254740994"}` |
| [json.integer-negative-safe-min](../../../cases/json-integers.json) | `"-9007199254740991"` | `{"kind":"equals","value":"-9007199254740991"}` |
| [json.integer-negative-two53](../../../cases/json-integers.json) | `"-9007199254740992"` | `{"kind":"equals","value":"-9007199254740992"}` |
| [json.integer-negative-two53-after](../../../cases/json-integers.json) | `"-9007199254740993"` | `{"kind":"equals","value":"-9007199254740993"}` |
| [json.integer-int64-max](../../../cases/json-integers.json) | `"9223372036854775807"` | `{"kind":"equals","value":"9223372036854775807"}` |
| [json.integer-two63](../../../cases/json-integers.json) | `"9223372036854775808"` | `{"kind":"equals","value":"9223372036854775808"}` |
| [json.integer-two63-after](../../../cases/json-integers.json) | `"9223372036854775809"` | `{"kind":"equals","value":"9223372036854775809"}` |
| [json.integer-negative-two63](../../../cases/json-integers.json) | `"-9223372036854775808"` | `{"kind":"equals","value":"-9223372036854775808"}` |
| [json.integer-negative-two63-after](../../../cases/json-integers.json) | `"-9223372036854775809"` | `{"kind":"equals","value":"-9223372036854775809"}` |
| [json.integer-uint64-max](../../../cases/json-integers.json) | `"18446744073709551615"` | `{"kind":"equals","value":"18446744073709551615"}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 32 比較中、不一致 6 件・対象外 0 件でした。

| サンプル | ライブラリ | 期待値 | 実際の値 |
| --- | --- | --- | --- |
| json.integer-two53-after | native-json-number | `{"kind":"equals","value":"9007199254740993"}` | `{"kind":"value","value":"9007199254740992"}` |
| json.integer-negative-two53-after | native-json-number | `{"kind":"equals","value":"-9007199254740993"}` | `{"kind":"value","value":"-9007199254740992"}` |
| json.integer-int64-max | native-json-number | `{"kind":"equals","value":"9223372036854775807"}` | `{"kind":"value","value":"9223372036854775808"}` |
| json.integer-two63-after | native-json-number | `{"kind":"equals","value":"9223372036854775809"}` | `{"kind":"value","value":"9223372036854775808"}` |
| json.integer-negative-two63-after | native-json-number | `{"kind":"equals","value":"-9223372036854775809"}` | `{"kind":"value","value":"-9223372036854775808"}` |
| json.integer-uint64-max | native-json-number | `{"kind":"equals","value":"18446744073709551615"}` | `{"kind":"value","value":"18446744073709551616"}` |

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [standard: RFC 8259 section 6 Numbers](https://www.rfc-editor.org/rfc/rfc8259.html#section-6)
  確認日 2026-12-10. JSON permits implementation range and precision limits. Binary64 implementations agree on integer values in [-(2^53)+1, (2^53)-1]; this does not require arbitrary-precision parsing.
  資料の版: RFC 8259, December 2017
- [policy: Exact integer value contract, revision 1](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/json.md)
  確認日 2026-12-10. Parse one bare JSON integer token and return the exact mathematical integer as a decimal string. Canonicalize negative zero to zero. This application contract deliberately exceeds the universally interoperable binary64 range.
  資料の版: Project exact-integer contract revision 1

[ルール一覧](index.md) · [検証結果](../results.md)
