# 切り捨ての方向を負数でも区別する

`decimal.toward-zero` · policy

## なぜ必要か

「下へ丸める」という説明が、ゼロ方向への切り捨てを指す場合と、負の無限大方向への丸めを指す場合があります。負数では結果が一致しません。

## 実装するときの注意

このルールの `down` は、指定桁より後をゼロ方向へ切り捨てる意味です。名前だけで判断せず、使う API の定義を確認します。標準の `toFixed` ではこの方式を選べないため、標準アダプターは対象外を返します。

## 具体例

`decimal.round-negative-truncate` は `-1.239` を小数2桁の `-1.23` にします。負の無限大方向なら `-1.24` となり、このルールとは違います。正の値を扱う `decimal.round-positive-truncate` は `1.239` を `1.23` にします。

## 検証する条件

Discard fractional digits beyond the requested places without increasing the magnitude, including for negative values.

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
| [decimal.round-positive-truncate](../../../cases/decimal.json) | `"1.239"` | `{"kind":"equals","value":"1.23"}` |
| [decimal.round-negative-truncate](../../../cases/decimal.json) | `"-1.239"` | `{"kind":"equals","value":"-1.23"}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 4 比較中、不一致 0 件・対象外 2 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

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
