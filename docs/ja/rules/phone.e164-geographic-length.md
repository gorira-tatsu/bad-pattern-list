# E.164 の対象番号を国番号込みで最大 15 桁に制限する

`phone.e164-geographic-length` · standard

## なぜ必要か

任意の長さの数字列を受け付ける欄では、長すぎる国際番号を見逃せます。ここで引用する E.164 の地理的番号では、国番号と国内有効番号を合わせて最大 15 桁です。契約者番号の部分だけを数えると、この境界を確認できません。

## 実装するときの注意

許容した区切りを解釈したうえで、有効な十進数字を数えます。先頭の + は表記記号なので桁数に含めません。国際番号の上限だけでなく、対象国の接頭辞や長さの規則も確認します。15 桁以内というだけでは有効な国内番号にならず、実際の割当を知るには別の証拠が必要です。

## 具体例

`phone.overlong-international` は `+44207946001812345` に false を期待します。+ の後ろに 17 桁あり、対象の上限を超えています。国番号の割当状況に関する推測に頼らず、特定した規格の上限を検証する例です。false はこの契約での拒否であり、所有権や実網への照会結果ではありません。

## 検証する条件

Reject the selected geographic international number when its country code and national significant number exceed the E.164 15-digit maximum.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `validate`.
- ルール改訂: 1
- 期間・版（原文）: ITU-T E.164 February 2026, Annex A section A.3.1.1.

- This case concerns the cited geographic E.164 category.
- A length within the maximum does not establish a valid national number.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.overlong-international](../../../cases/phone.json) | `"+44207946001812345"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 2 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

このルールで受け付けない入力の例:

- [phone.overlong-international](../../../cases/phone.json): `"+44207946001812345"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [standard: ITU-T E.164 (02/2026), A.3.1.1](https://www.itu.int/rec/dologin_pub.asp?id=T-REC-E.164-202602-I!!PDF-E&lang=e&type=items)
  確認日 2026-12-10. Geographic-area international numbers have at most 15 digits.
- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  確認日 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.

[ルール一覧](index.md) · [検証結果](../results.md)
