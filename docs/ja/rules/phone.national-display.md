# 国内向けの表示形式を明示して整形する

`phone.national-display` · policy

## なぜ必要か

電話番号の見た目に、世界共通の唯一の正解があるわけではありません。空白、括弧、ハイフンは読みやすさを助けますが、その変更だけで契約者番号が変わるとは限りません。表示文字列だけを識別用に保存すると、整形ライブラリの更新でも扱いが難しくなります。

## 実装するときの注意

表示上の契約を明示し、国際表記や有効性の検査とは別にテストします。正規化した値と画面表示は分けて扱います。ここでの完全一致の失敗は、このプロジェクトが選んだ表示に合わないという意味であり、直ちに番号規格への違反を示しません。差分を確認してから期待値を変更します。

## 具体例

`phone.us-national-format` は `+12025550100` から `(202) 555-0100` を期待します。括弧、空白、ハイフンも意図した出力です。一方、英国のケースでは英国向けの空白配置を期待します。どちらもフィクション用予約番号なので、表示が一致しても所有権や到達性は分かりません。

## 検証する条件

Return the exact national display punctuation declared by the selected UK or US fixture.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: GB, US.
- 操作: `national`.
- ルール改訂: 1
- 期間・版（原文）: Version 1 project display contract, adopted 2026-12-10.

- Exact spaces, parentheses, and hyphens are display choices rather than universal validity rules.
- No ownership or delivery check is performed.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.uk-national-format](../../../cases/phone.json) | `"+442079460018"` | `{"kind":"equals","value":"020 7946 0018"}` |
| [phone.us-national-format](../../../cases/phone.json) | `"+12025550100"` | `{"kind":"equals","value":"(202) 555-0100"}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 4 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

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
- [official: About the North American Numbering Plan](https://nanpa.com/about)
  確認日 2026-12-10. Country code 1 precedes ten-digit NANP numbers.
- [official: 555 Line Numbers: fictitious non-working numbers](https://www.nanpa.com/numbering/555-line-numbers)
  確認日 2026-12-10. 555-0100 through 555-0199 are reserved fictional numbers.

[ルール一覧](index.md) · [検証結果](../results.md)
