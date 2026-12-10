# 台湾の地域別の国内有効桁数を確認する

`phone.tw-geographic-length` · official

## なぜ必要か

地理的番号に限っても、一つの国内桁数がすべての地域に当てはまるとは限りません。引用した台湾の表は、対象の台北の地域コード 2 と桃園の地域コード 3 を区別しています。一方だけを基準にした入力欄では、他方を拒否したり、不完全な値を受理したりする可能性があります。

## 実装するときの注意

地理的接頭辞を解釈して、対応する国内有効桁数を確認します。+886 は数えず、国内発信用の表記とも区別します。メタデータの更新時にも通知の日付を残します。選択した行は、すべての割当やサービス区分について完全かつ最新の一覧を示すものではありません。

## 具体例

`phone.tw-taipei-one-short` は `+88620000000` に false を期待します。地域コード 2 の国内部分は 8 桁で、対象の 9 桁に足りません。桃園の短い例は別途、8 桁の区分と比較します。false は合成入力の構造上の拒否であり、契約者やその所有権の照会結果ではありません。

## 検証する条件

Reject the selected Taipei area-2 input outside nine national significant digits and the selected Taoyuan area-3 input below eight digits.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: TW.
- 操作: `validate`.
- ルール改訂: 1
- 期間・版（原文）: Communication January 10, 2023, ITU bulletin 1261 geographic rows 2 and 3.

- The dated category table is not a current inventory of every Taiwanese number.
- Only the selected invalid boundaries are tested.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.tw-taipei-one-short](../../../cases/phone-asia-na.json) | `"+88620000000"` | `{"kind":"equals","value":false}` |
| [phone.tw-taipei-one-long](../../../cases/phone-asia-na.json) | `"+8862000000000"` | `{"kind":"equals","value":false}` |
| [phone.tw-taoyuan-one-short](../../../cases/phone-asia-na.json) | `"+8863000000"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 6 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

このルールで受け付けない入力の例:

- [phone.tw-taipei-one-short](../../../cases/phone-asia-na.json): `"+88620000000"` → `false`
- [phone.tw-taipei-one-long](../../../cases/phone-asia-na.json): `"+8862000000000"` → `false`
- [phone.tw-taoyuan-one-short](../../../cases/phone-asia-na.json): `"+8863000000"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: Telephone Service: +886, communication of 10.I.2023; geographic rows 2 and 3](https://www.ituob.org/issues/1261-en/)
  確認日 2026-12-10. The 2023 table specifies nine significant digits for Taipei and eight for Taoyuan.
- [policy: Scope](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope)
  確認日 2026-12-10. Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

[ルール一覧](index.md) · [検証結果](../results.md)
