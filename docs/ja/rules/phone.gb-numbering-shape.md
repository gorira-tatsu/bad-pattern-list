# 英国番号の構造と契約者部分の有無を確認する

`phone.gb-numbering-shape` · official

## なぜ必要か

構造の検査に通っても、その番号が割り当てられていたり、電話がつながったりする証明にはなりません。ドラマ用予約番号は、通常の契約者を示さなくても番号としての形を満たせます。一方、国番号と市外局番だけでは完全な番号になりません。

## 実装するときの注意

製品が必要とする検証の段階を決めます。形の検査で欠落を検出できても、利用者による番号の管理を確認するには別の認証が必要です。構造が正しい予約番号と、不完全な番号の両方を回帰テストに残します。一つのロンドンの例から世界共通の最小桁数を決めないでください。

## 具体例

`phone.uk-valid-pattern` は `+442079460018` に true を期待します。これは対象のロンドン番号の形を満たすという意味で、所有権や到達性を示しません。`phone.too-short` は契約者部分のない `+44 20` に false を期待します。認識できる接頭辞と完全な番号を混同しないための組です。

## 検証する条件

Accept the reserved London example's numbering shape and reject an input containing only the country and area codes.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: GB.
- 操作: `validate`.
- ルール改訂: 1
- 期間・版（原文）: Ofcom plan with cited April 2025 changes and drama-number guidance accessed 2026-12-10.

- Reserved fiction numbers can satisfy the shape without being assigned subscribers.
- No universal minimum length is inferred for all countries or UK service categories.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.uk-valid-pattern](../../../cases/phone.json) | `"+442079460018"` | `{"kind":"equals","value":true}` |
| [phone.too-short](../../../cases/phone.json) | `"+44 20"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 4 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

このルールで受け付けない入力の例:

- [phone.too-short](../../../cases/phone.json): `"+44 20"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: B2.1-B2.2; Appendix A, London](https://www.ofcom.org.uk/siteassets/resources/documents/phones-telecoms-and-internet/information-for-industry/numbering/other/national-numbering-plan.pdf?v=401943#page=17)
  確認日 2026-12-10. UK numbers normally have ten digits excluding national prefix 0; 020 identifies London.
- [official: Geographic area: London; Notes](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama)
  確認日 2026-12-10. 020 7946 0000-0999 is a reserved drama range.
- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  確認日 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.

[ルール一覧](index.md) · [検証結果](../results.md)
