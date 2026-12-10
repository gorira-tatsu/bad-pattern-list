# 入力された文字列をそのまま保持する

`name.preserve-original` · policy

## なぜ必要か

氏名は、検証する前の加工で情報を失うことがあります。空白で分割すると名前の構成を決めつけることになり、前後の空白の削除、記号の除去、Unicode正規化も元の文字列を変えます。文字列の `Null` を欠損値と扱えば、入力自体が消えてしまいます。このルールでは、元の値の保持と、業務上受け付ける値の判断を分けます。

## 実装するときの注意

収集・転送する文字列は元の形で保持します。検索や表示に正規化した値が必要なら、変換を明示し、元の値も残します。この検証は実在する人の氏名かどうかを判断しません。制御文字のケースもデータ欠落の検出用であり、すべてのフォームで受け付けることを勧めるものではありません。[氏名の根拠資料](../../evidence/name.md)も参照してください。

## 具体例

`name.literal-null-title` は文字列 `"Null"` を渡し、同じ文字列 `"Null"` が返ることを期待します。JSONの `null`、空文字、プロパティの欠落へ変われば失敗です。確認しているのは本人の身元ではなく、値の保持です。

## 検証する条件

Return the identical UTF-16 code-unit sequence without trimming, splitting, truncation, or normalization.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `preserve`.
- ルール改訂: 1
- 期間・版（原文）: Version 1 project contract, adopted 2026-12-10.

- This is string preservation, not a legal-name or identity validator.
- Control characters and repeated letters in stress fixtures are not claimed to be valid personal names.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [name.boundary-ascii-19](../../../cases/name-boundaries.json) | `"xxxxxxxxxxxxxxxxxxx"` | `{"kind":"equals","value":"xxxxxxxxxxxxxxxxxxx"}` |
| [name.boundary-ascii-20](../../../cases/name-boundaries.json) | `"xxxxxxxxxxxxxxxxxxxx"` | `{"kind":"equals","value":"xxxxxxxxxxxxxxxxxxxx"}` |
| [name.boundary-ascii-21](../../../cases/name-boundaries.json) | `"xxxxxxxxxxxxxxxxxxxxx"` | `{"kind":"equals","value":"xxxxxxxxxxxxxxxxxxxxx"}` |
| [name.boundary-multibyte-20](../../../cases/name-boundaries.json) | `"名名名名名名名名名名名名名名名名名名名名"` | `{"kind":"equals","value":"名名名名名名名名名名名名名名名名名名名名"}` |
| [name.boundary-supplementary-10](../../../cases/name-boundaries.json) | `"𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷"` | `{"kind":"equals","value":"𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷𠮷"}` |
| [name.boundary-combining-20](../../../cases/name-boundaries.json) | `"éééééééééééééééééééé"` | `{"kind":"equals","value":"éééééééééééééééééééé"}` |
| [name.boundary-nul-roundtrip](../../../cases/name-boundaries.json) | `"A\u0000B"` | `{"kind":"equals","value":"A\u0000B"}` |
| [name.boundary-line-break-roundtrip](../../../cases/name-boundaries.json) | `"A\nB"` | `{"kind":"equals","value":"A\nB"}` |
| [name.literal-null-title](../../../cases/name-boundaries.json) | `"Null"` | `{"kind":"equals","value":"Null"}` |
| [name.literal-null-upper](../../../cases/name-boundaries.json) | `"NULL"` | `{"kind":"equals","value":"NULL"}` |
| [name.literal-undefined](../../../cases/name-boundaries.json) | `"undefined"` | `{"kind":"equals","value":"undefined"}` |
| [name.empty-preserve](../../../cases/name-boundaries.json) | `""` | `{"kind":"equals","value":""}` |
| [name.mononym](../../../cases/name.json) | `"Sora"` | `{"kind":"equals","value":"Sora"}` |
| [name.diacritic](../../../cases/name.json) | `"Zoë Example"` | `{"kind":"equals","value":"Zoë Example"}` |
| [name.decomposed](../../../cases/name.json) | `"Zoë Example"` | `{"kind":"equals","value":"Zoë Example"}` |
| [name.apostrophe](../../../cases/name.json) | `"Ari O'Example"` | `{"kind":"equals","value":"Ari O'Example"}` |
| [name.hyphen](../../../cases/name.json) | `"Ari-Lin Example"` | `{"kind":"equals","value":"Ari-Lin Example"}` |
| [name.arabic](../../../cases/name.json) | `"نور مثال"` | `{"kind":"equals","value":"نور مثال"}` |
| [name.japanese](../../../cases/name.json) | `"例示 太郎"` | `{"kind":"equals","value":"例示 太郎"}` |
| [name.multiple-parts](../../../cases/name.json) | `"Ana Luz de Ejemplo"` | `{"kind":"equals","value":"Ana Luz de Ejemplo"}` |
| [name.long](../../../cases/name.json) | `"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"` | `{"kind":"equals","value":"ExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExampleExample"}` |
| [name.surrounding-space](../../../cases/name.json) | `"  Sora Example  "` | `{"kind":"equals","value":"  Sora Example  "}` |
| [name.supplementary](../../../cases/name.json) | `"𠮷野 例"` | `{"kind":"equals","value":"𠮷野 例"}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 69 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [policy: String preservation and nonempty boundary](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/boundaries.md)
  確認日 2026-12-10. The selected contract preserves every input code unit. Nonempty means UTF-16 length greater than zero, without trimming.
- [standard: ECMA-262 section 6.1.4 The String Type](https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type)
  確認日 2026-12-10. JavaScript strings consist of UTF-16 code units; code-unit counts need not equal code points or displayed characters.
- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/name.md#project-policy)
  確認日 2026-12-10. preserve returns the identical UTF-16 sequence without trimming, splitting or normalization; nonempty returns whether its length exceeds zero. Neither operation validates identity.
- [guidance: To split or not to split?; Strategies for splitting up names](https://www.w3.org/International/questions/qa-personal-names)
  確認日 2026-12-10. Name structures vary; requiring a family name or inferring components from word order excludes some users.
- [guidance: Implications for character support](https://www.w3.org/International/questions/qa-personal-names)
  確認日 2026-12-10. Name collection can require non-Latin scripts and accented characters; Unicode supports these repertoires.
- [standard: UAX #15 revision 58: §1.1 Canonical and Compatibility Equivalence; §1.2 Normalization Forms](https://www.unicode.org/reports/tr15/tr15-58.html#Norm_Forms)
  確認日 2026-12-10. Canonically equivalent text can have different code-point sequences; normalization transforms representations, so exact preservation must not normalize.
- [standard: ECMA-262 §6.1.4: The String Type](https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type)
  確認日 2026-12-10. Strings are sequences of UTF-16 code units; supplementary characters use surrogate pairs, and empty strings have zero length.
- [guidance: Other things](https://www.w3.org/International/questions/qa-personal-names)
  確認日 2026-12-10. Personal-name fields should allow punctuation such as apostrophes and hyphens.
- [guidance: To split or not to split?](https://www.w3.org/International/questions/qa-personal-names)
  確認日 2026-12-10. Allow enough space for longer names; character count and storage byte count are different limits.

[ルール一覧](index.md) · [検証結果](../results.md)
