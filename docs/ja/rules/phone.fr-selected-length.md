# フランスの対象国内番号が一桁欠けた場合を拒否する

`phone.fr-selected-length` · official

## なぜ必要か

既知の接頭辞で始まっても、短く切れた番号は完全ではありません。対象のフランス本土の例は、文書化された映像作品用の接頭辞を含みますが、一桁不足しています。解析器の部分的な認識だけで受理すると、入力ミスを隠してしまいます。

## 実装するときの注意

入力欄が許す区切りを処理した後、この区分の国内表記全体の長さを確認します。フランス本土という適用範囲を残し、海外地域や特殊サービスのすべてへ同じ条件を広げないでください。映像作品用の予約接頭辞は安全なテスト例の根拠ですが、近い文字列をすべて割当済みの番号にするものではありません。

## 具体例

`phone.fr-truncated` は FR コンテキストの `019900000` に false を期待します。国内表記が 9 桁で、対象の 10 桁に足りません。正規化の成功例には完全な末尾が残っています。ここでの false は構造上の拒否であり、別の整形成功も含め、所有権や到達性は証明しません。

## 検証する条件

Reject the selected metropolitan 01 99 00 fixture when the national-format input is one digit short of ten digits.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: FR.
- 操作: `validate`.
- ルール改訂: 1
- 期間・版（原文）: ARCEP adopted plan version January 1, 2026.

- This is not a rule for every French overseas or special-service number.
- Reserved audiovisual roots are not proof of subscriber assignment.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.fr-truncated](../../../cases/phone-eu.json) | `"019900000"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 2 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

このルールで受け付けない入力の例:

- [phone.fr-truncated](../../../cases/phone-eu.json): `"019900000"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: Annex 1, plan version 1 January 2026, Numéros pour œuvres audiovisuelles, printed pages 54-55/67; general number formats](https://www.arcep.fr/uploads/tx_gsavis/25-2215.pdf)
  確認日 2026-12-10. The 01 99 00 root is reserved for audiovisual fiction. Metropolitan international notation uses +33 without the national prefix 0.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  確認日 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

[ルール一覧](index.md) · [検証結果](../results.md)
