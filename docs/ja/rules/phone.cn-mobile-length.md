# 中国の対象モバイル接頭辞の国内有効桁数を検証する

`phone.cn-mobile-length` · official

## なぜ必要か

見慣れた携帯電話の接頭辞でも、数字の欠落や余分な一桁を隠していることがあります。引用した通知では、対象の 191 と 167 の区分について国内有効番号を 11 桁としています。+86 や携帯接頭辞で始まるかだけでは不十分です。

## 実装するときの注意

国番号を除いた国内有効番号に長さの規則を適用します。接頭辞と出典の日付を証拠に残します。この通知だけで、中国の全接頭辞の現在の割当を確認したことにはなりません。一桁短いケースと長いケースを組にして、切り詰めや余分な末尾数字を解析器が黙って受け付けないか確認します。

## 具体例

`phone.cn-191-one-short` は `+861910000000` に false を期待します。国内部分は 10 桁で、対象の 11 桁に足りません。これは合成した拒否ケースで、有効な契約者の実例を示していません。false は宣言した検証の結果であり、人物の識別、所有権、実網での到達性の検査ではありません。

## 検証する条件

Reject the selected 191 or 167 mobile-prefix input when its national significant number does not contain eleven digits.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: CN.
- 操作: `validate`.
- ルール改訂: 1
- 期間・版（原文）: MIIT communication September 6, 2018, published in ITU bulletin 1157.

- This dated notification is not a current allocation inventory for every Chinese prefix.
- The fixtures are invalid boundaries; no positive subscriber acceptance is established.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.cn-191-one-short](../../../cases/phone-asia-na.json) | `"+861910000000"` | `{"kind":"equals","value":false}` |
| [phone.cn-191-one-long](../../../cases/phone-asia-na.json) | `"+86191000000000"` | `{"kind":"equals","value":false}` |
| [phone.cn-167-one-long](../../../cases/phone-asia-na.json) | `"+86167000000000"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 6 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

このルールで受け付けない入力の例:

- [phone.cn-191-one-short](../../../cases/phone-asia-na.json): `"+861910000000"` → `false`
- [phone.cn-191-one-long](../../../cases/phone-asia-na.json): `"+86191000000000"` → `false`
- [phone.cn-167-one-long](../../../cases/phone-asia-na.json): `"+86167000000000"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: Telephone Service: China +86, communication of 6.IX.2018; rows 191, 162 and 167](https://www.ituob.org/issues/1157-en/)
  確認日 2026-12-10. The 2018 notification specifies exactly eleven national digits for prefixes 191, 162, and 167.
- [policy: Scope](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope)
  確認日 2026-12-10. Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

[ルール一覧](index.md) · [検証結果](../results.md)
