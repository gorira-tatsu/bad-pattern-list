# メールのローカル部を64オクテットで区切る

`email.smtp-local-length` · standard

## なぜ必要か

構文が正しいローカル部でも、対象のSMTPの長さ制限を超えることがあります。アドレス全体の長さだけを確認しても、この独立した上限は検出できません。単位は表示文字数やJavaScriptのUTF-16コード単位数ではなく、オクテットです。ASCIIの例の長さ判定を、そのまま国際化メールへ広げることもできません。

## 実装するときの注意

ローカル部の構文と、適用するバイト数の上限を別々に確認します。このケースはASCIIだけを使い、文字数とオクテット数を一致させています。上限ちょうどと1バイト超過を試します。長さに合わせて切り詰めると別のメールボックスになるため、勝手に短縮しません。SMTPUTF8は別の根拠とケースを用意します。[長さの根拠](../../evidence/email.md)を参照してください。

## 具体例

`email.local-65` の入力は `"a".repeat(65) + "@example.com"` で、期待値は `false` です。64文字の隣接ケースは `true` を期待します。どちらも実際に受信できるかどうかは判断しません。

## 検証する条件

The selected unextended SMTP local-part must fit within 64 octets; ASCII fixtures test the exact limit and one octet above it.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `validate-email`.
- ルール改訂: 1
- 期間・版（原文）: RFC 5321 section 4.5.3.1.1, October 2008.

- Octets are not JavaScript UTF-16 code units.
- These cases do not exercise SMTPUTF8 extensions.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [email.local-64](../../../cases/email.json) | `"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@example.com"` | `{"kind":"equals","value":true}` |
| [email.local-65](../../../cases/email.json) | `"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@example.com"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 8 比較中、不一致 3 件・対象外 0 件でした。

| サンプル | ライブラリ | 期待値 | 実際の値 |
| --- | --- | --- | --- |
| email.local-65 | zod-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.local-65 | valibot-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.local-65 | yup-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |

このルールで受け付けない入力の例:

- [email.local-65](../../../cases/email.json): `"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@example.com"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [standard: RFC 5321 section 4.5.3.1.1 Local-part](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.1)
  確認日 2026-12-10. The SMTP local-part limit is 64 octets. These fixtures use ASCII, so octets equal character count.

[ルール一覧](index.md) · [検証結果](../results.md)
