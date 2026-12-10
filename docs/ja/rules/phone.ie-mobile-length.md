# アイルランドの対象携帯番号の契約者部分を検証する

`phone.ie-mobile-length` · official

## なぜ必要か

桁数の規則は、国だけでなく番号の種類にも依存します。対象のアイルランドの 089 契約者番号は契約者部分が 7 桁ですが、引用した計画ではメールボックス番号を別に扱います。一つの共通桁数へまとめると、別の正当なサービスを拒否しかねません。

## 実装するときの注意

意図する区分を特定してから、番号全体の構造を検査します。失敗の確認では、国内接頭辞、携帯コード、契約者部分の区別を残します。契約者番号の規則を全入力に強制するようにライブラリを「修正」せず、出典のメールボックスの例外も見えるようにします。ここでは全アイルランドサービスの網羅を主張しません。

## 具体例

`phone.ie-mobile-truncated` は `089011000` に false を期待します。089 の後が必要な 7 桁ではなく 6 桁です。ドラマ用予約範囲の整形例に隣接する欠落境界を検査しています。false は検証方針上の結果であり、契約者への照会や入力番号の所有者の確認ではありません。

## 検証する条件

Reject the selected 089 subscriber input when it lacks one of the seven subscriber digits following the national mobile prefix.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: IE.
- 操作: `validate`.
- ルール改訂: 1
- 期間・版（原文）: ComReg 15136R4, April 2024, Appendix 10 Table 3.

- Eight-digit mailbox numbers are a separate category.
- The rule does not describe every Irish service prefix.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.ie-mobile-truncated](../../../cases/phone-eu.json) | `"089011000"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 2 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

このルールで受け付けない入力の例:

- [phone.ie-mobile-truncated](../../../cases/phone-eu.json): `"089011000"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: Appendix 10, Table 3, 089 row, page 65/91](https://www.comreg.ie/media/2024/04/ComReg-15136R4.pdf)
  確認日 2026-12-10. 089 subscriber numbers have seven digits; 089 011 0000 through 089 011 0999 are reserved for drama. Eight-digit mailbox numbers are a separate category.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  確認日 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

[ルール一覧](index.md) · [検証結果](../results.md)
