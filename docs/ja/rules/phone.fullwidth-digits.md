# 方針として全角数字の電話番号入力を受け付ける

`phone.fullwidth-digits` · policy

## なぜ必要か

東アジアの入力環境などでは、利用者が全角数字を入力することがあります。ASCII だけを認める検査は、製品として受け付けたい入力まで拒否するかもしれません。ただし、Unicode に互換対応が定義されていることと、すべての電話番号解析器がそれを受け付けることは別です。

## 実装するときの注意

電話番号欄が U+FF10〜U+FF19 を受け付けるかを決め、明示的にテストします。許容する場合は、必要に応じて元の入力を保持し、番号の正規化時に決めた数字変換を適用します。この方針を氏名や無関係な識別子へ自動的に広げないでください。互換正規化が意味のある表記を変える場合があります。

## 具体例

`phone.fullwidth` は GB コンテキストの `０２０ ７９４６ ００１８` から ASCII の `+442079460018` を期待します。全角入力の許容方針と英国の国内接頭辞処理を合わせた例です。変換の一致は、番号の割当、所有権、通話の到達性を証明しません。

## 検証する条件

Map the selected fullwidth decimal digits to ASCII and normalize the UK fixture according to its stated country context.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: GB.
- 操作: `e164`.
- ルール改訂: 1
- 期間・版（原文）: Unicode 18.0 compatibility mappings and version 1 project input policy.

- Unicode compatibility mappings do not require every phone parser to accept fullwidth input.
- The rule does not authorize general compatibility normalization of names or other identifiers.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.fullwidth](../../../cases/phone.json) | `"０２０ ７９４６ ００１８"` | `{"kind":"equals","value":"+442079460018"}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 2 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [standard: Halfwidth and Fullwidth Forms: U+FF10-U+FF19](https://www.unicode.org/Public/18.0.0/charts/PDF/UFF00.pdf)
  確認日 2026-12-10. Fullwidth decimal digits have compatibility mappings to ASCII digits.
- [official: Geographic area: London; Notes](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama)
  確認日 2026-12-10. 020 7946 0000-0999 is a reserved drama range.
- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  確認日 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.

[ルール一覧](index.md) · [検証結果](../results.md)
