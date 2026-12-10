# SMTPのパス全体の長さを確認する

`email.smtp-path-length` · standard

## なぜ必要か

ローカル部と各ドメインラベルの上限を守っても、メールボックス全体がSMTPのパス表現に収まるとは限りません。ここで対象にする送信元経路指定のない表現では、メールボックスを山括弧で囲みます。その2バイトが256オクテットの枠を使うため、本文字列に残るのは254オクテットです。

## 実装するときの注意

各部分の検証に加え、全体の長さも確認します。必要な記号を含め、インターフェースへ渡す実際の表現で数えます。254という値を、あらゆるメール関連の欄の普遍的な上限として扱わないでください。ケースはASCIIであり、送信元経路指定や配達は検証しません。[SMTPパスの根拠](../../evidence/email.md)を参照してください。

## 具体例

`email.mailbox-255` は `"a".repeat(64) + "@" + "b".repeat(63) + "." + "c".repeat(63) + "." + "d".repeat(50) + ".example.com"` を使い、`false` を期待します。各部分の上限には収まっても、255バイトの文字列と山括弧で257バイトになります。

## 検証する条件

A non-source-routed mailbox inside angle brackets must fit the 256-octet SMTP path limit, leaving at most 254 octets for the mailbox text.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `validate-email`.
- ルール改訂: 1
- 期間・版（原文）: RFC 5321 sections 4.1.2 and 4.5.3.1.3, October 2008.

- The derivation applies to this path representation; source routes consume additional space.
- Delivery remains untested.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [email.mailbox-254](../../../cases/email.json) | `"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb…` | `{"kind":"equals","value":true}` |
| [email.mailbox-255](../../../cases/email.json) | `"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb…` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 8 比較中、不一致 3 件・対象外 0 件でした。

| サンプル | ライブラリ | 期待値 | 実際の値 |
| --- | --- | --- | --- |
| email.mailbox-255 | zod-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.mailbox-255 | valibot-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.mailbox-255 | yup-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |

このルールで受け付けない入力の例:

- [email.mailbox-255](../../../cases/email.json): `"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb`… → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [standard: RFC 5321 sections 4.1.2 Path and 4.5.3.1.3 Path limit](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.3)
  確認日 2026-12-10. A path is at most 256 octets including punctuation. The selected non-source-routed mailbox leaves 254 octets after its enclosing angle brackets.

[ルール一覧](index.md) · [検証結果](../results.md)
