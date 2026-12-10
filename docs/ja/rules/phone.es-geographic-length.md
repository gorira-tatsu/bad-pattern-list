# スペインの対象地理的番号を 9 桁で検証する

`phone.es-geographic-length` · official

## なぜ必要か

市外局番らしい接頭辞が見つかっても、一桁の追加や欠落を見逃してはいけません。対象のスペインの地理的番号は国内 9 桁で、国内接頭辞の 0 はありません。他国の先頭 0 や桁数の慣習を流用すると、検査を誤る可能性があります。

## 実装するときの注意

ES コンテキストで宣言された地理的区分を検証し、国内数字を数えます。8 桁と 10 桁の例を組にして、9 桁境界の両側を確認します。緊急用短縮番号や別のサービス区分は対象に含めません。この主張は「スペインのすべての電話番号は 9 桁」よりも意図的に狭くしています。

## 具体例

`phone.es-geographic-one-short` は 8 桁の `91222222` に false を期待します。組になる `9122222222` は一桁長すぎます。どちらも合成した拒否ケースであり、有効な契約者番号の例ではありません。false は対象の検証契約に対する結果で、人物の識別、所有権、到達性とは関係しません。

## 検証する条件

Reject the selected geographic national number when it contains eight or ten digits instead of nine.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: ES.
- 操作: `validate`.
- ルール改訂: 1
- 期間・版（原文）: BOE national numbering-plan annex cited in the fixtures, accessed 2026-12-10.

- The rule is not a universal length constraint for short codes or every service category.
- Only invalid boundaries are tested.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.es-geographic-one-short](../../../cases/phone-eu.json) | `"91222222"` | `{"kind":"equals","value":false}` |
| [phone.es-geographic-one-long](../../../cases/phone-eu.json) | `"9122222222"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 4 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

このルールで受け付けない入力の例:

- [phone.es-geographic-one-short](../../../cases/phone-eu.json): `"91222222"` → `false`
- [phone.es-geographic-one-long](../../../cases/phone-eu.json): `"9122222222"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: Annex, Plan nacional de numeración telefónica, sections 4.1-4.2, 5.1 and 6.1](https://www.boe.es/buscar/act.php?id=BOE-A-2004-21841)
  確認日 2026-12-10. Ordinary geographic numbers use nine national digits. Short codes and separately designated services have exceptions; these fixtures use the geographic 91 prefix.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  確認日 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

[ルール一覧](index.md) · [検証結果](../results.md)
