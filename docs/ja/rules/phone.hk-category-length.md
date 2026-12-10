# 香港のサービス区分ごとに対象桁数を確認する

`phone.hk-category-length` · official

## なぜ必要か

「香港の番号はすべて 8 桁」という規則は広すぎます。ここでの対象は特定の固定番号と大量着信用番号の区分です。地域全体に同じ長さを強制すると、別の規則を持つサービスを拒否してしまう可能性があります。

## 実装するときの注意

サービス区分を特定してから、その長さの条件を適用します。+852 を除いて国内数字を数え、区分に固有の例外を証拠に残します。OFCA の文書は同じ URL の内容が更新されるため、URL が不変でも規則は不変と考えず、版を記録して見直します。未確認の有効な契約者例を作らず、無効な境界をテストします。

## 具体例

`phone.hk-mass-calling-one-long` は `+852900300000` に false を期待します。国内部分が 9 桁で、対象の 9003 区分の 8 桁境界を超えています。この false は当該区分での検証拒否です。実際の番号照会や所有権の証明を行った結果ではありません。

## 検証する条件

Reject the selected 210 fixed-category input outside eight digits, and the selected 9003 mass-calling input above eight digits.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: HK.
- 操作: `validate`.
- ルール改訂: 1
- 期間・版（原文）: OFCA numbering plan issue December 1, 2026, page 16 and FAQ (7).

- Hong Kong numbers are not universally eight digits across every service category.
- The mutable source URL must be checked for edition changes.
- Invalid boundary fixtures do not establish positive subscriber coverage.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.hk-fixed-one-short](../../../cases/phone-asia-na.json) | `"+8522100000"` | `{"kind":"equals","value":false}` |
| [phone.hk-fixed-one-long](../../../cases/phone-asia-na.json) | `"+852210000000"` | `{"kind":"equals","value":false}` |
| [phone.hk-mass-calling-one-long](../../../cases/phone-asia-na.json) | `"+852900300000"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 6 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

このルールで受け付けない入力の例:

- [phone.hk-fixed-one-short](../../../cases/phone-asia-na.json): `"+8522100000"` → `false`
- [phone.hk-fixed-one-long](../../../cases/phone-asia-na.json): `"+852210000000"` → `false`
- [phone.hk-mass-calling-one-long](../../../cases/phone-asia-na.json): `"+852900300000"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: Issue 1.12.2026, last update 30.11.2026; page 16, Allocation/Assignment table, row 2100-0000 to 2109-9999](https://www.ofca.gov.hk/filemanager/ofca/en/content_311/no_plan.pdf)
  確認日 2026-12-10. The selected fixed-line category uses eight national digits. Other Hong Kong categories can have different lengths.
- [policy: Scope](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope)
  確認日 2026-12-10. Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.
- [official: Issue 1.12.2026, FAQ (7), page 4: 900-prefixed Infoline rules, S=3](https://www.ofca.gov.hk/filemanager/ofca/en/content_311/no_plan.pdf)
  確認日 2026-12-10. 9003 mass-calling numbers have at most eight digits; the broader 900 category is not uniformly eight digits.

[ルール一覧](index.md) · [検証結果](../results.md)
