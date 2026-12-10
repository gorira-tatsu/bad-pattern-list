# 電話番号欄全体が空でなく番号であることを検証する

`phone.full-field-validation` · policy

## なぜ必要か

文章中から番号を見つける処理と、電話番号欄全体を検証する処理は異なります。抽出 API は文章から番号を正しく取り出せても、登録フォームではその文章全体を拒否したい場合があります。API の用途を取り違えると、余計な文章を含む入力を受理してしまいます。

## 実装するときの注意

欄に一つの完全な番号を求める場合は、入力全体を対象にする解析・検証を選びます。任意入力かどうかはフォーム側で別に決めます。この操作が空文字を拒否しても、すべての製品で電話番号を必須にすべきという意味ではありません。文章からの抽出には別の契約を設けます。

## 具体例

`phone.prose-extraction` は `Call +44 20 7946 0018 now` に false を期待します。中の番号が認識できても、周囲の文章がこの方針に合わないためです。`phone.empty` も false になります。どちらも欄の受理条件であり、人物の存在や番号の所有権を検査した結果ではありません。

## 検証する条件

Reject an empty value and prose surrounding a recognizable phone number under the complete-field validation contract.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `validate`.
- ルール改訂: 1
- 期間・版（原文）: Version 1 project field policy, adopted 2026-12-10.

- An extraction API may correctly return a number from prose under a different contract.
- Optional form fields are outside this operation.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.empty](../../../cases/phone.json) | `""` | `{"kind":"equals","value":false}` |
| [phone.prose-extraction](../../../cases/phone.json) | `"Call +44 20 7946 0018 now"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 4 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

このルールで受け付けない入力の例:

- [phone.empty](../../../cases/phone.json): `""` → `false`
- [phone.prose-extraction](../../../cases/phone.json): `"Call +44 20 7946 0018 now"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  確認日 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.
- [official: Geographic area: London; Notes](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama)
  確認日 2026-12-10. 020 7946 0000-0999 is a reserved drama range.

[ルール一覧](index.md) · [検証結果](../results.md)
