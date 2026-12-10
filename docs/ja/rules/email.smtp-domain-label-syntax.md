# SMTPのドメインラベルで文字の位置を検証する

`email.smtp-domain-label-syntax` · standard

## なぜ必要か

ドメイン名は、使われている文字だけでは構文を判定できません。文字の位置と、空のラベルがあるかも関係します。また、先頭の数字をすべて拒否する検証は、この形式に対して厳しすぎます。

## 実装するときの注意

受け付ける位置と拒否する位置を対にしてテストします。ドメイン構文、DNSの検索、メールボックスの所有確認を区別してください。末尾のハイフンや連続したドットを削除して通すと、入力されたアドレスを変えてしまいます。63オクテットの上限は、別のラベル長のルールで扱います。

## 具体例

`email.domain-internal-hyphen` の `user@a-b.example.com` は `true` を期待します。ハイフンをラベル末尾に移した `email.domain-trailing-hyphen` は `false` です。`email.domain-leading-digit` は `true`、空のラベルを含む `email.domain-empty-label` は `false` を期待します。すべて `example.com` 配下の合成入力で、DNSへの問い合わせは行いません。

## 検証する条件

Within the selected ASCII SMTP mailbox profile, accept internal hyphens and leading digits in domain labels. Reject trailing hyphens and empty labels.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `validate-email`.
- ルール改訂: 1
- 期間・版（原文）: RFC 5321 section 4.1.2, October 2008; selected ASCII SMTP mailbox profile.

- This checks SMTP DNS-name syntax without DNS queries.
- Address literals, internationalized labels and delivery are outside this profile.
- Label length is covered by email.dns-label-length.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [email.domain-internal-hyphen](../../../cases/email-syntax-boundaries.json) | `"user@a-b.example.com"` | `{"kind":"equals","value":true}` |
| [email.domain-trailing-hyphen](../../../cases/email-syntax-boundaries.json) | `"user@ab-.example.com"` | `{"kind":"equals","value":false}` |
| [email.domain-leading-digit](../../../cases/email-syntax-boundaries.json) | `"user@1a.example.com"` | `{"kind":"equals","value":true}` |
| [email.domain-empty-label](../../../cases/email-syntax-boundaries.json) | `"user@a..example.com"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 16 比較中、不一致 1 件・対象外 0 件でした。

| サンプル | ライブラリ | 期待値 | 実際の値 |
| --- | --- | --- | --- |
| email.domain-trailing-hyphen | zod-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |

このルールで受け付けない入力の例:

- [email.domain-trailing-hyphen](../../../cases/email-syntax-boundaries.json): `"user@ab-.example.com"` → `false`
- [email.domain-empty-label](../../../cases/email-syntax-boundaries.json): `"user@a..example.com"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [standard: RFC 5321 section 4.1.2 Domain, sub-domain, Let-dig and Ldh-str](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2)
  確認日 2026-12-10. Every label is nonempty and starts and ends with a letter or digit. A hyphen is permitted inside a label.

[ルール一覧](index.md) · [検証結果](../results.md)
