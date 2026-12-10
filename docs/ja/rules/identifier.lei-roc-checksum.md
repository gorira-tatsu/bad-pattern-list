# LEI の文字形式とチェック桁

`identifier.lei-roc-checksum` · policy

## なぜ必要か

チェック桁が合っても、法人が実在することや LEI が現在有効なことは確認できません。また、入力の前後の空白や小文字をライブラリが自動変換する場合があります。

## 実装するときの注意

番号は識別子の種類と一緒に文字列で保存します。正規化と検証は別の処理として決めてください。このルールは ROC が示す5・6文字目が `00` の割当形式を対象とし、すべての歴史的な LEI を網羅しません。割当先や状態には、取得時点が分かる GLEIF の登録情報を使用します。

## 具体例

`identifier.lei-check-99` の `99990000000000009399` は `false` を期待します。計算上の正しい末尾は `02` です。`99` に置き換えると差が97になり、全体を97で割った余りだけでは誤りを検出できません。`identifier.lei-synthetic-checksum` は算式に合う合成データですが、登録済み法人を表すとは主張していません。

## 検証する条件

Accept exactly 20 uppercase ASCII alphanumeric characters with positions 5-6 equal to 00 and final two decimal digits equal to the generated ISO 7064 MOD 97-10 check pair. Do not normalize or query a registry.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `validate-lei`.
- ルール改訂: 1
- 期間・版（原文）: Project revision 1, adopted 2026-12-10; ROC allocation shape only, not a validator for all historical LEI assignments.

- Legacy assignments outside this selected 00-reserved allocation profile are not covered.
- Prefix assignment, entity existence, registration status, and ownership require separate registry evidence.
- The uppercase/no-trimming rule is a declared input policy.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [identifier.lei-official-example](../../../cases/identifiers.json) | `"506700GE1G29325QX363"` | `{"kind":"equals","value":true}` |
| [identifier.lei-altered-check](../../../cases/identifiers.json) | `"506700GE1G29325QX364"` | `{"kind":"equals","value":false}` |
| [identifier.lei-short](../../../cases/identifiers.json) | `"506700GE1G29325QX36"` | `{"kind":"equals","value":false}` |
| [identifier.lei-long](../../../cases/identifiers.json) | `"506700GE1G29325QX3630"` | `{"kind":"equals","value":false}` |
| [identifier.lei-lowercase](../../../cases/identifiers.json) | `"506700ge1g29325qx363"` | `{"kind":"equals","value":false}` |
| [identifier.lei-padded](../../../cases/identifiers.json) | `" 506700GE1G29325QX363 "` | `{"kind":"equals","value":false}` |
| [identifier.lei-reserved-position](../../../cases/identifiers.json) | `"99990100000000000034"` | `{"kind":"equals","value":false}` |
| [identifier.lei-check-99](../../../cases/identifiers.json) | `"99990000000000009399"` | `{"kind":"equals","value":false}` |
| [identifier.lei-synthetic-checksum](../../../cases/identifiers.json) | `"99990000000000000087"` | `{"kind":"equals","value":true}` |
| [identifier.lei-all-zero](../../../cases/identifiers.json) | `"00000000000000000000"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 20 比較中、不一致 4 件・対象外 0 件でした。

| サンプル | ライブラリ | 期待値 | 実際の値 |
| --- | --- | --- | --- |
| identifier.lei-lowercase | parse-lei | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| identifier.lei-padded | parse-lei | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| identifier.lei-reserved-position | parse-lei | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| identifier.lei-check-99 | parse-lei | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |

このルールで受け付けない入力の例:

- [identifier.lei-altered-check](../../../cases/identifiers.json): `"506700GE1G29325QX364"` → `false`
- [identifier.lei-short](../../../cases/identifiers.json): `"506700GE1G29325QX36"` → `false`
- [identifier.lei-long](../../../cases/identifiers.json): `"506700GE1G29325QX3630"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: The LEI: code structure, characters 1-20](https://www.leiroc.org/lei.htm)
  確認日 2026-12-10. The selected ROC allocation shape has reserved 00 at positions 5-6 and two MOD 97-10 check digits. This profile does not cover legacy assignments with another shape.
  SHA-256: `69afae127cc14ca9397913ee2c198c6c2c18c45c21b3d303692ae66d50406f2d`
- [official: Generating a Check Digit, steps 1-5 and Table I](https://www.consumerfinance.gov/rules-policy/regulations/1003/2026-01-07/c/)
  確認日 2026-12-10. This official reproduction of ISO/IEC 7064 MOD 97-10 maps A-Z to 10-35, appends 00, and subtracts the modulo-97 remainder from 98. It explains the arithmetic, not which LEI prefixes are assigned.
  資料の版: 12 CFR 1003 Appendix C, 2026-01-07 version; ISO/IEC 7064:2003 algorithm
  SHA-256: `8c8f41e7935f7dd2229c48b91ffabf27fd56855cfca2afe8a0ff32b896a7f246`
- [policy: Strict offline identifier profile](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/identifiers.md)
  確認日 2026-12-10. Accept exact uppercase ASCII LEI text or ASCII Japanese corporate-number digits. Do not trim, normalize fullwidth characters, or claim assignment/status.
  資料の版: Project identifier profile revision 1

[ルール一覧](index.md) · [検証結果](../results.md)
