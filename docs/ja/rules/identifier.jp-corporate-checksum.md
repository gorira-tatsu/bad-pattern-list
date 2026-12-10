# 日本の法人番号の桁数とチェック桁

`identifier.jp-corporate-checksum` · official

## なぜ必要か

法人番号は13桁です。登記法人の基礎になる12桁の会社法人等番号とは異なります。数値として読み込むと、余分な先頭のゼロなどが検証前に消えることがあります。

## 実装するときの注意

文字列のまま桁数と文字種を確認し、後ろ12桁に国税庁の算式を適用します。番号の割当、商号、住所や状態を確認する場合は、登録情報を別に取得してください。チェック桁だけで実在性を判断しません。

## 具体例

`identifier.jp-official-example` は国税庁の計算例 `8700110005901` です。基礎番号 `700110005901` から検査用数字 `8` を算出します。先頭の1桁を除いた `identifier.jp-registration-number` は不一致になります。`identifier.jp-zero-base` の合成データ `9000000000000` は計算上は一致しますが、実際に割り当てられた番号であることは確認していません。

## 検証する条件

Accept 13 raw ASCII digits when the first digit equals 9 minus the weighted sum of the following 12 digits modulo 9; weights alternate 1 and 2 from the rightmost digit.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: JP.
- 操作: `validate-jp-corporate-number`.
- ルール改訂: 1
- 期間・版（原文）: NTA formula snapshot retrieved 2026-12-10; source PDFs do not state an edition date.

- No assignment or organization-type validation is performed.
- The 12-digit company registration number is a different identifier.
- Fullwidth normalization and whitespace trimming are excluded by the declared input policy.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [identifier.jp-official-example](../../../cases/identifiers.json) | `"8700110005901"` | `{"kind":"equals","value":true}` |
| [identifier.jp-altered-check](../../../cases/identifiers.json) | `"7700110005901"` | `{"kind":"equals","value":false}` |
| [identifier.jp-registration-number](../../../cases/identifiers.json) | `"700110005901"` | `{"kind":"equals","value":false}` |
| [identifier.jp-too-long](../../../cases/identifiers.json) | `"08700110005901"` | `{"kind":"equals","value":false}` |
| [identifier.jp-fullwidth](../../../cases/identifiers.json) | `"８７００１１０００５９０１"` | `{"kind":"equals","value":false}` |
| [identifier.jp-whitespace](../../../cases/identifiers.json) | `"8700110005901 "` | `{"kind":"equals","value":false}` |
| [identifier.jp-zero-base](../../../cases/identifiers.json) | `"9000000000000"` | `{"kind":"equals","value":true}` |
| [identifier.jp-all-zero](../../../cases/identifiers.json) | `"0000000000000"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 16 比較中、不一致 0 件・対象外 8 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

このルールで受け付けない入力の例:

- [identifier.jp-altered-check](../../../cases/identifiers.json): `"7700110005901"` → `false`
- [identifier.jp-registration-number](../../../cases/identifiers.json): `"700110005901"` → `false`
- [identifier.jp-too-long](../../../cases/identifiers.json): `"08700110005901"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: Page 1, check-digit formula and symbol definitions](https://www.houjin-bangou.nta.go.jp/documents/houjinbangounokousei.pdf)
  確認日 2026-12-10. The 13-digit number has a leading check digit and a 12-digit base. Starting at the rightmost base digit, weights alternate 1 and 2; check digit is 9 minus weighted sum modulo 9.
  SHA-256: `f4f8a52e05ed4afb7f18bb0a301bf56918b9c3c6461cb3b95964718a833c1079`
- [official: Page 1, assumed base 700110005901](https://www.houjin-bangou.nta.go.jp/documents/checkdigit.pdf)
  確認日 2026-12-10. NTA gives the illustrative base 700110005901 and calculates check digit 8, producing 8700110005901. This is an arithmetic example, not an assertion about a current company.
  SHA-256: `f792b5ff121dd152204058dfa31d976326a33ac6219a5f3aa1bb483567e7a5a7`
- [policy: Strict offline identifier profile](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md)
  確認日 2026-12-10. Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.
  資料の版: Project identifier profile revision 1

[ルール一覧](index.md) · [検証結果](../results.md)
