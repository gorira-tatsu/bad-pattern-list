# 十進数を二進数に変換せず加算する

`decimal.exact-addition` · policy

## なぜ必要か

十進数の文字列を JavaScript の Number に変換すると、計算前に精度が失われることがあります。後から引き算をしても、失われた桁は戻りません。

## 実装するときの注意

十進演算ライブラリへ渡すまで入力を文字列で保持し、計算に十分な精度を指定します。このルールは通貨の小数桁数や請求書の処理方針を決めるものではありません。

## 具体例

`decimal.add-tenths` は `0.1 + 0.2` の結果に文字列 `0.3` を期待します。`decimal.add-integer-cancellation` は `9007199254740993 + -9007199254740992` に `1` を期待します。二進数への変換で最初の値が変わると、後者の差も失われます。期待値は比較対象の出力から作らず、正確な十進演算で決めています。

## 検証する条件

Return the exact sum of the two bounded decimal strings as a plain decimal string without redundant fractional zeroes.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `decimal-add`.
- ルール改訂: 1
- 期間・版（原文）: Project contract revision 1, adopted 2026-12-10, using General Decimal Arithmetic 1.70 rounding definitions.

- This is an arithmetic contract, not a currency-scale, accounting, invoice, or tax rule.
- Signed-zero preservation, exponent notation and values outside the bounded plain-decimal profile are not covered.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [decimal.add-tenths](../../../cases/decimal.json) | `"0.1"` | `{"kind":"equals","value":"0.3"}` |
| [decimal.add-seven-tenths](../../../cases/decimal.json) | `"0.7"` | `{"kind":"equals","value":"0.8"}` |
| [decimal.add-negative-tenths](../../../cases/decimal.json) | `"-0.1"` | `{"kind":"equals","value":"-0.3"}` |
| [decimal.add-integer-successor](../../../cases/decimal.json) | `"9007199254740992"` | `{"kind":"equals","value":"9007199254740993"}` |
| [decimal.add-integer-cancellation](../../../cases/decimal.json) | `"9007199254740993"` | `{"kind":"equals","value":"1"}` |
| [decimal.add-trailing-zeroes](../../../cases/decimal.json) | `"1.20"` | `{"kind":"equals","value":"3.5"}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 12 比較中、不一致 5 件・対象外 0 件でした。

| サンプル | ライブラリ | 期待値 | 実際の値 |
| --- | --- | --- | --- |
| decimal.add-tenths | native-number | `{"kind":"equals","value":"0.3"}` | `{"kind":"value","value":"0.30000000000000004"}` |
| decimal.add-seven-tenths | native-number | `{"kind":"equals","value":"0.8"}` | `{"kind":"value","value":"0.7999999999999999"}` |
| decimal.add-negative-tenths | native-number | `{"kind":"equals","value":"-0.3"}` | `{"kind":"value","value":"-0.30000000000000004"}` |
| decimal.add-integer-successor | native-number | `{"kind":"equals","value":"9007199254740993"}` | `{"kind":"value","value":"9007199254740992"}` |
| decimal.add-integer-cancellation | native-number | `{"kind":"equals","value":"1"}` | `{"kind":"value","value":"0"}` |

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [standard: Arithmetic operations: add](https://speleotrove.com/decimal/daops.html#refadd)
  確認日 2026-12-10. Addition aligns decimal coefficients and adds their signed values before applying the chosen precision. The bounded project inputs fit within the configured 50-digit precision.
  資料の版: General Decimal Arithmetic 1.70 (2009-04-07)
- [policy: Bounded decimal arithmetic profile](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md)
  確認日 2026-12-10. Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.
  資料の版: Project decimal arithmetic contract revision 1

[ルール一覧](index.md) · [検証結果](../results.md)
