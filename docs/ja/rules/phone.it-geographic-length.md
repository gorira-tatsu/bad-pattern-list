# イタリアの通常上限と交換機の例外を区別する

`phone.it-geographic-length` · official

## なぜ必要か

番号計画には通常の最大長に対する例外があります。イタリアの地理的番号をすべて 11 桁超で拒否すると、引用した私設交換機向けの一桁追加の例外を無視します。下限についても、解析できることだけでは番号の最小長を満たすとはいえません。

## 実装するときの注意

明示された例外も超える境界をテストし、例外をルールの説明に残します。整形と検証を分けることも重要です。入力が短すぎても、地理的番号の最初の 0 は有効数字として残ります。日付の付いたミラノの最小長の表は、選択した例のために使い、全イタリアの現在の割当一覧として扱いません。

## 具体例

`phone.it-beyond-switchboard-limit` は `0212345678901` に false を期待します。国内 13 桁なので、通常上限も一桁延長の例外も超えます。`phone.it-too-short` は、別の操作で整形できる `02000` も拒否します。false は構造上の拒否で、割当、所有権、到達性の確認ではありません。

## 検証する条件

Reject the five-digit Milan synthetic input and the thirteen-digit geographic input that exceeds even the cited private-switchboard exception.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: IT.
- 操作: `validate`.
- ルール改訂: 1
- 期間・版（原文）: Milan minimum from AGCOM June 25, 2012 notification; maximum and exception from AGCOM 8/15/CIR Article 7.

- The ordinary eleven-digit maximum has a one-extra-digit private-switchboard exception.
- The dated minimum table is not a current allocation inventory.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.it-too-short](../../../cases/phone-eu.json) | `"02000"` | `{"kind":"equals","value":false}` |
| [phone.it-beyond-switchboard-limit](../../../cases/phone-eu.json) | `"0212345678901"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 4 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

このルールで受け付けない入力の例:

- [phone.it-too-short](../../../cases/phone-eu.json): `"02000"` → `false`
- [phone.it-beyond-switchboard-limit](../../../cases/phone-eu.json): `"0212345678901"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: AGCOM communication 25 June 2012, numbering table, 02 Milano row, PDF page 3](https://www.itu.int/dms_pub/itu-t/oth/02/02/T020200006B0001PDFE.pdf)
  確認日 2026-12-10. The Milan geographic row lists a six-digit minimum. The short synthetic fixture has only five national digits; no subscriber is represented.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  確認日 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.
- [official: Annex A to decision 8/15/CIR, Article 7(2)-(3)](https://www.agcom.it/sites/default/files/migration/attachment/Allegato%2020-2-2015.pdf)
  確認日 2026-12-10. Geographic numbering includes its initial 0. The 11-digit maximum has a one-extra-digit private-switchboard exception, so the overlength fixture uses 13 national digits.

[ルール一覧](index.md) · [検証結果](../results.md)
