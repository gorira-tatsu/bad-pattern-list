# オランダの対象国内表記を接頭辞込みで数える

`phone.nl-geographic-length` · official

## なぜ必要か

桁数を検査するときは、どの表記を数えるかを明示する必要があります。対象のオランダの地理的番号では、国内表記は先頭の 0 と市外局番を含む 10 桁です。この数え方を国際表記と混ぜると、一桁ずれた拒否や不完全な番号の受理につながります。

## 実装するときの注意

NL コンテキストの国内地理的表記として解釈してから、この境界を確認します。別に規定される機器間通信用など、すべてのオランダのサービスへ 10 桁の条件を広げないでください。短い例と長い例を残し、検査が最小長だけ、または最大長だけの条件になっていないか確認します。

## 具体例

`phone.nl-geographic-one-short` は国内表記で 9 桁の `020222222` に false を期待します。組になる `02022222222` は 11 桁で、こちらも失敗します。対象のアムステルダム区分の構造を確認する合成例です。false は契約上の拒否であり、割当検索、所有権の認証、実際の発信をした結果ではありません。

## 検証する条件

Reject the selected Amsterdam national-format input when it has nine or eleven digits instead of ten including national prefix 0.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: NL.
- 操作: `validate`.
- ルール改訂: 1
- 期間・版（原文）: ACM numbering report 2025, as cited in the fixtures.

- This does not establish a universal Dutch service-number length.
- Only the selected geographic invalid boundaries are tested.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.nl-geographic-one-short](../../../cases/phone-eu.json) | `"020222222"` | `{"kind":"equals","value":false}` |
| [phone.nl-geographic-one-long](../../../cases/phone-eu.json) | `"02022222222"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 4 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

このルールで受け付けない入力の例:

- [phone.nl-geographic-one-short](../../../cases/phone-eu.json): `"020222222"` → `false`
- [phone.nl-geographic-one-long](../../../cases/phone-eu.json): `"02022222222"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: Monitor Nummeruitgifte 2024, April 2025, section 4.1.1, printed page 8/19](https://www.acm.nl/system/files/documents/monitor-nummeruitgifte-2024.pdf)
  確認日 2026-12-10. Geographic numbers have ten digits in national form including their area prefix. This is not a length rule for every Dutch service.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  確認日 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

[ルール一覧](index.md) · [検証結果](../results.md)
