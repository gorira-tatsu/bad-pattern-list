# 空白を削除せず、空文字かどうかを調べる

`name.nonempty-code-units` · policy

## なぜ必要か

「必須」と「空でない」は同じ条件とは限りません。先に空白を削除する検証器は空白だけの入力を空と扱い、元の文字列の長さを見る検証器は空と扱いません。この違いを決めずに比較すると、前処理の違いをライブラリの不具合と誤認します。

## 実装するときの注意

入力があること、見える文字があること、業務上適切な値であることを別々に決めます。この操作は元のUTF-16コード単位数だけを調べ、空白を削除しません。画面上の文字数の計測でも、氏名の正当性の確認でもありません。登録フォームで厳しい条件を採用する場合は、その条件を別のルールとして定義します。[境界値の方針](../../evidence/boundaries.md)を参照してください。

## 具体例

`name.boundary-space-only` の入力 `" "` は空白1個で、期待値は `true` です。長さが0を超えるためです。一方、空文字 `""` の期待値は `false` です。実際の `null` は文字列とは型が異なり、ケースの入力検証で拒否されます。

## 検証する条件

Return true exactly when the input has at least one UTF-16 code unit.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: 地域共通.
- 操作: `nonempty`.
- ルール改訂: 1
- 期間・版（原文）: Version 1 project contract, adopted 2026-12-10.

- A whitespace-only string is nonempty under this contract.
- A registration form may choose a different policy; this rule does not establish name validity.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [name.boundary-space-only](../../../cases/name-boundaries.json) | `" "` | `{"kind":"equals","value":true}` |
| [name.boundary-empty-nonempty](../../../cases/name-boundaries.json) | `""` | `{"kind":"equals","value":false}` |
| [name.empty](../../../cases/name.json) | `""` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 9 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

このルールで受け付けない入力の例:

- [name.boundary-empty-nonempty](../../../cases/name-boundaries.json): `""` → `false`
- [name.empty](../../../cases/name.json): `""` → `false`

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
- [standard: ECMA-262 §6.1.4: The String Type](https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type)
  確認日 2026-12-10. Strings are sequences of UTF-16 code units; supplementary characters use surrogate pairs, and empty strings have zero length.

[ルール一覧](index.md) · [検証結果](../results.md)
