# メールドメイン内の各DNSラベルを確認する

`email.dns-label-length` · standard

## なぜ必要か

メールのドメインは、ドットで区切られたDNSラベルごとにも上限があります。ドメイン全体やメールアドレス全体の長さだけでは、一つのラベルの超過を見落とします。また、ホスト名らしい構文でもDNSに存在するとは限りません。文字列の検証とネットワークへの問い合わせは別です。

## 実装するときの注意

各ラベルのオクテット数と使用できる文字を確認します。DNSの通信形式での名前全体の上限は、別の制約として扱います。ケースは予約ドメイン `example.com` の下にASCIIのラベルを置きます。国際化したラベルは、数える前に対象の表現を別途決める必要があります。このテストにDNS問い合わせは不要です。[DNSラベルの根拠](../../evidence/email.md)を参照してください。

## 具体例

`email.domain-label-64` は `"user@" + "a".repeat(64) + ".example.com"` を入力し、`false` を期待します。63文字の隣接ケースは `true` です。全体としては短いアドレスなので、総文字数だけでは超過を検出できません。

## 検証する条件

Each DNS label in the selected mailbox domain is limited to 63 octets. Test 63 and 64 ASCII octets without querying DNS.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `validate-email`.
- ルール改訂: 1
- 期間・版（原文）: RFC 1035 sections 2.3.4 and 3.1, November 1987.

- This is the per-label bound, not the full DNS wire-name length.
- Hostname syntax is a separate constraint; internationalized labels are outside this batch.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [email.domain-label-63](../../../cases/email.json) | `"user@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.example.com"` | `{"kind":"equals","value":true}` |
| [email.domain-label-64](../../../cases/email.json) | `"user@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.example.com"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 8 比較中、不一致 2 件・対象外 0 件でした。

| サンプル | ライブラリ | 期待値 | 実際の値 |
| --- | --- | --- | --- |
| email.domain-label-64 | zod-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.domain-label-64 | valibot-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |

このルールで受け付けない入力の例:

- [email.domain-label-64](../../../cases/email.json): `"user@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.example.com"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [standard: RFC 1035 sections 2.3.4 and 3.1 DNS labels](https://www.rfc-editor.org/rfc/rfc1035.html#section-2.3.4)
  確認日 2026-12-10. An individual DNS label has at most 63 octets. These fixtures use ASCII labels beneath the reserved example.com domain.

[ルール一覧](index.md) · [検証結果](../results.md)
