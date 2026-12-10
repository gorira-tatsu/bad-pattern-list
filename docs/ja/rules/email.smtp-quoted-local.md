# SMTPの引用符付きローカル部と制御文字を区別する

`email.smtp-quoted-local` · standard

## なぜ必要か

メールアドレスをすべての `@` で分割すると、引用符の中にある `@` まで区切ってしまいます。バックスラッシュを削除しても構造が変わることがあります。このテストでは、引用符の中で許される文字と、引用符があっても許されない制御文字を分けます。

## 実装するときの注意

受け付ける形式を決め、その形式を扱えるパーサーを選びます。エラーを説明するときは入力値を保持します。制御文字や引用符を削除して検証を通さないでください。ここで扱うのはSMTPのメールボックス構文で、メールヘッダーの折り返し構文ではありません。検証に通ってもメールボックスの存在は分かりません。

## 具体例

`email.quoted-at-sign` の `"a@b"@example.com` は `true` を期待します。最初の `@` は引用符の中の文字です。`email.quoted-escaped-tab` は `false` を期待します。バックスラッシュの次にあるのは文字 `t` ではなく実際のタブで、JSONでは `\t` と表示されます。期待値に使った文字範囲は出典から確認できます。

## 検証する条件

Within the selected ASCII SMTP mailbox profile, accept the tested escaped printable characters and quoted at sign. Reject literal or escaped tab and CR/LF in a local-part.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `validate-email`.
- ルール改訂: 1
- 期間・版（原文）: RFC 5321 section 4.1.2, October 2008; selected ASCII SMTP mailbox profile.

- This checks SMTP mailbox syntax, not folding or obsolete syntax in message headers.
- A syntax match does not establish mailbox existence or delivery.
- A form validator may deliberately choose a narrower policy.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [email.quoted-escaped-quote](../../../cases/email-syntax-boundaries.json) | `"\"a\\\"b\"@example.com"` | `{"kind":"equals","value":true}` |
| [email.quoted-escaped-backslash](../../../cases/email-syntax-boundaries.json) | `"\"a\\\\b\"@example.com"` | `{"kind":"equals","value":true}` |
| [email.quoted-escaped-space](../../../cases/email-syntax-boundaries.json) | `"\"a\\ b\"@example.com"` | `{"kind":"equals","value":true}` |
| [email.quoted-at-sign](../../../cases/email-syntax-boundaries.json) | `"\"a@b\"@example.com"` | `{"kind":"equals","value":true}` |
| [email.quoted-tab](../../../cases/email-syntax-boundaries.json) | `"\"a\tb\"@example.com"` | `{"kind":"equals","value":false}` |
| [email.quoted-crlf](../../../cases/email-syntax-boundaries.json) | `"\"a\r\nb\"@example.com"` | `{"kind":"equals","value":false}` |
| [email.quoted-escaped-tab](../../../cases/email-syntax-boundaries.json) | `"\"a\\\tb\"@example.com"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 28 比較中、不一致 15 件・対象外 0 件でした。

| サンプル | ライブラリ | 期待値 | 実際の値 |
| --- | --- | --- | --- |
| email.quoted-escaped-quote | zod-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-quote | valibot-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-quote | yup-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-backslash | zod-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-backslash | valibot-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-backslash | yup-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-space | zod-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-space | valibot-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-space | yup-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-at-sign | zod-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-at-sign | valibot-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-at-sign | yup-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-tab | validator-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.quoted-crlf | validator-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.quoted-escaped-tab | validator-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |

このルールで受け付けない入力の例:

- [email.quoted-tab](../../../cases/email-syntax-boundaries.json): `"\"a\tb\"@example.com"` → `false`
- [email.quoted-crlf](../../../cases/email-syntax-boundaries.json): `"\"a\r\nb\"@example.com"` → `false`
- [email.quoted-escaped-tab](../../../cases/email-syntax-boundaries.json): `"\"a\\\tb\"@example.com"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [standard: RFC 5321 section 4.1.2 Quoted-string, QcontentSMTP, qtextSMTP and quoted-pairSMTP](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2)
  確認日 2026-12-10. Quoted local-parts permit printable ASCII and space; double quotes and backslashes need escaping. ASCII controls are excluded, including after a backslash.

[ルール一覧](index.md) · [検証結果](../results.md)
