# 採用したASCIIメールアドレス構文を検証する

`email.ascii-mailbox-syntax` · policy

## なぜ必要か

見慣れたメールアドレスの正規表現が、SMTPの構文をすべて表しているとは限りません。キャレットなどの記号は引用符なしのローカル部に使え、引用符の有無によって空白や先頭のドットの扱いも変わります。登録フォームが狭い条件を採用することはありますが、その選択を明示しない比較では差の原因が見えません。

## 実装するときの注意

製品が受け付ける形式を決めて記録します。このルールはASCIIのローカル部とDNS名のドメインを対象とし、表示名、アドレスリテラル、SMTPUTF8を含みません。正規表現に合わせるために記号を削除・書き換えないでください。構文が正しくてもDNSの存在、所有、到達性は分かりません。[メールの対象範囲](../../evidence/email.md)を参照してください。

## 具体例

`email.special-atom` の `"^_^@example.com"` は、この形式では `true` を期待します。キャレットとアンダースコアは許された文字です。実用的なフォーム用の正規表現が拒否した場合も、期待値を狭めず方針の差として記録します。

## 検証する条件

Validate an ASCII mailbox with a DNS-name domain under the selected SMTP grammar. Accept permitted atom punctuation and quoted local-parts; reject empty dot atoms and invalid hostname edges.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `validate-email`.
- ルール改訂: 1
- 期間・版（原文）: RFC 5321 (October 2008), RFC 5322 (October 2008), with this explicitly constrained application profile.

- SMTPUTF8, address literals, comments and display-name header syntax are outside this profile, not universally invalid.
- No DNS, delivery or provider alias equivalence is tested.
- Practical form validators may deliberately implement a narrower grammar.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [email.empty-input](../../../cases/email-syntax-boundaries.json) | `""` | `{"kind":"equals","value":false}` |
| [email.simple](../../../cases/email.json) | `"user@example.com"` | `{"kind":"equals","value":true}` |
| [email.plus-tag](../../../cases/email.json) | `"user+tag@example.com"` | `{"kind":"equals","value":true}` |
| [email.special-atom](../../../cases/email.json) | `"^_^@example.com"` | `{"kind":"equals","value":true}` |
| [email.quoted-space](../../../cases/email.json) | `"\"a b\"@example.com"` | `{"kind":"equals","value":true}` |
| [email.quoted-leading-dot](../../../cases/email.json) | `"\".user\"@example.com"` | `{"kind":"equals","value":true}` |
| [email.leading-dot](../../../cases/email.json) | `".user@example.com"` | `{"kind":"equals","value":false}` |
| [email.trailing-dot](../../../cases/email.json) | `"user.@example.com"` | `{"kind":"equals","value":false}` |
| [email.consecutive-dots](../../../cases/email.json) | `"a..b@example.com"` | `{"kind":"equals","value":false}` |
| [email.empty-local](../../../cases/email.json) | `"@example.com"` | `{"kind":"equals","value":false}` |
| [email.non-ascii-local](../../../cases/email.json) | `"é@example.com"` | `{"kind":"equals","value":false}` |
| [email.domain-leading-hyphen](../../../cases/email.json) | `"user@-a.example.com"` | `{"kind":"equals","value":false}` |
| [email.domain-underscore](../../../cases/email.json) | `"user@a_b.example.com"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 52 比較中、不一致 12 件・対象外 0 件でした。

| サンプル | ライブラリ | 期待値 | 実際の値 |
| --- | --- | --- | --- |
| email.empty-input | yup-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.special-atom | zod-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.special-atom | valibot-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-space | zod-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-space | valibot-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-space | yup-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-leading-dot | zod-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-leading-dot | valibot-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-leading-dot | yup-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.leading-dot | yup-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.trailing-dot | yup-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.consecutive-dots | yup-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |

このルールで受け付けない入力の例:

- [email.empty-input](../../../cases/email-syntax-boundaries.json): `""` → `false`
- [email.leading-dot](../../../cases/email.json): `".user@example.com"` → `false`
- [email.trailing-dot](../../../cases/email.json): `"user.@example.com"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [standard: RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2)
  確認日 2026-12-10. SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard: RFC 5322 section 3.2.3 atext](https://www.rfc-editor.org/rfc/rfc5322.html#section-3.2.3)
  確認日 2026-12-10. The atext production includes plus, caret and underscore, among other ASCII punctuation.
- [policy: ASCII SMTP mailbox profile](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/email.md)
  確認日 2026-12-10. This profile checks an ASCII mailbox with a DNS-name domain. It excludes display names, comments, address literals and SMTPUTF8 without asserting that other email profiles are invalid.

[ルール一覧](index.md) · [検証結果](../results.md)
