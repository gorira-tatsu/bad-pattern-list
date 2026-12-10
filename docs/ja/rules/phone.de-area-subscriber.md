# ドイツの市外局番だけの入力を拒否する

`phone.de-area-subscriber` · official

## なぜ必要か

市外局番として認識できても、完全な電話番号とは限りません。解析器が 030 からベルリンを特定できるのは、地理的接頭辞を解釈したということです。その部分的な認識を欄の検証成功とすると、契約者部分のない入力を受け付けてしまいます。

## 実装するときの注意

DE コンテキストを指定したうえで、番号欄全体を検証します。欠落の検査を、ドイツの全地理的番号に対する固定桁数へ置き換えないでください。このケースが確かめるのは、市外局番だけでは足りないという点です。解析で得た付随情報と、フォームが使う最終的な受理の真偽値を分けます。

## 具体例

`phone.de-area-only` は `030` に false を期待します。0 は国内接頭辞、30 は対象のベルリンの市外局番ですが、その後に契約者番号がありません。false は欄全体に対するこの要件を表します。別に用意したベルリンのドラマ用番号の整形例は契約者数字を含み、異なる操作を検証します。

## 検証する条件

Reject the selected Berlin input containing only its national prefix and area code.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: DE.
- 操作: `validate`.
- ルール改訂: 1
- 期間・版（原文）: Bundesnetzagentur numbering references accessed 2026-12-10, as identified in the fixture.

- This does not impose one fixed length on all German geographic numbers.
- The case does not test every German service category.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.de-area-only](../../../cases/phone-eu.json) | `"030"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 2 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

このルールで受け付けない入力の例:

- [phone.de-area-only](../../../cases/phone-eu.json): `"030"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: Ortsnetzrufnummern, Berlin row](https://bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/DramaNumbers/artikel.html)
  確認日 2026-12-10. Berlin drama range: (0)30 23125 000 through 999; permanently not assigned to subscribers.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  確認日 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

[ルール一覧](index.md) · [検証結果](../results.md)
