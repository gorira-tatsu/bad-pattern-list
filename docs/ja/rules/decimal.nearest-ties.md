# 丸めの境界でどちらを選ぶか明示する

`decimal.nearest-ties` · policy

## なぜ必要か

「最も近い値に丸める」だけでは、ちょうど中間の値をどちらへ丸めるか決まりません。入力が正確な十進数なのか、二進数に変換済みなのかでも結果が変わります。

## 実装するときの注意

小数点以下の桁数と丸め方式を指定します。`half-up` は中間の値をゼロから遠い方へ丸めます。`half-even` は残す桁が偶数になる方を選びます。法律や製品の方針は、この計算規則とは別に確認します。

## 具体例

`decimal.round-negative-half-up` は `-2.5` を `-3` にします。`decimal.round-negative-even-lower` は同じ入力を `-2` にします。`decimal.round-positive-1005` は正確な十進数 `1.005` を小数2桁へ丸めて `1.01` とします。標準の `toFixed` は二進数に変換した値を丸めるため、その差が結果に現れます。

## 検証する条件

Round the exact decimal value to the requested fractional places. half-up resolves exact ties away from zero; half-even resolves ties to an even retained digit.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `decimal-round`.
- ルール改訂: 1
- 期間・版（原文）: Project contract revision 1, adopted 2026-12-10, using General Decimal Arithmetic 1.70 rounding definitions.

- This is an arithmetic contract, not a currency-scale, accounting, invoice, or tax rule.
- Signed-zero preservation, exponent notation and values outside the bounded plain-decimal profile are not covered.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [decimal.round-positive-1005](../../../cases/decimal.json) | `"1.005"` | `{"kind":"equals","value":"1.01"}` |
| [decimal.round-positive-2675](../../../cases/decimal.json) | `"2.675"` | `{"kind":"equals","value":"2.68"}` |
| [decimal.round-negative-1005](../../../cases/decimal.json) | `"-1.005"` | `{"kind":"equals","value":"-1.01"}` |
| [decimal.round-negative-2675](../../../cases/decimal.json) | `"-2.675"` | `{"kind":"equals","value":"-2.68"}` |
| [decimal.round-positive-half-up](../../../cases/decimal.json) | `"2.5"` | `{"kind":"equals","value":"3"}` |
| [decimal.round-negative-half-up](../../../cases/decimal.json) | `"-2.5"` | `{"kind":"equals","value":"-3"}` |
| [decimal.round-even-lower](../../../cases/decimal.json) | `"2.5"` | `{"kind":"equals","value":"2"}` |
| [decimal.round-even-upper](../../../cases/decimal.json) | `"3.5"` | `{"kind":"equals","value":"4"}` |
| [decimal.round-negative-even-lower](../../../cases/decimal.json) | `"-2.5"` | `{"kind":"equals","value":"-2"}` |
| [decimal.round-negative-even-upper](../../../cases/decimal.json) | `"-3.5"` | `{"kind":"equals","value":"-4"}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 20 比較中、不一致 4 件・対象外 4 件でした。

| サンプル | ライブラリ | 期待値 | 実際の値 |
| --- | --- | --- | --- |
| decimal.round-positive-1005 | native-number | `{"kind":"equals","value":"1.01"}` | `{"kind":"value","value":"1.00"}` |
| decimal.round-positive-2675 | native-number | `{"kind":"equals","value":"2.68"}` | `{"kind":"value","value":"2.67"}` |
| decimal.round-negative-1005 | native-number | `{"kind":"equals","value":"-1.01"}` | `{"kind":"value","value":"-1.00"}` |
| decimal.round-negative-2675 | native-number | `{"kind":"equals","value":"-2.68"}` | `{"kind":"value","value":"-2.67"}` |

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [standard: Arithmetic context: rounding algorithms](https://speleotrove.com/decimal/damodel.html)
  確認日 2026-12-10. The model distinguishes nearest with ties away from zero, nearest with ties to even, and truncation toward zero. A product must select a mode explicitly.
  資料の版: General Decimal Arithmetic 1.70 (2009-04-07)
- [policy: Bounded decimal arithmetic profile](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/decimal.md)
  確認日 2026-12-10. Plain decimal string inputs have at most 20 integer and 20 fractional digits. Addition returns a plain decimal string without redundant fractional zeroes; rounding returns the requested fixed number of fractional digits. No tax or currency policy is implied.
  資料の版: Project decimal arithmetic contract revision 1

[ルール一覧](index.md) · [検証結果](../results.md)
