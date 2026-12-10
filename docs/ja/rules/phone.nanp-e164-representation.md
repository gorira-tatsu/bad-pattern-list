# 米国とカナダの番号を +1 の国際表記へ変換する

`phone.nanp-e164-representation` · policy

## なぜ必要か

国番号が +1 だからといって、米国の番号とは限りません。カナダも北米番号計画に参加しています。+1 を見て国を常に US に設定すると、整形結果は正しく見えても、国の付随情報を誤る可能性があります。

## 実装するときの注意

国内表記には入力時の国コンテキストを渡し、共有されている国番号の解釈は番号計画を持つライブラリに任せます。入力欄で許す括弧や空白と、保存する国際表記を分けて考えます。整形結果から国籍、単独の所有者、到達性を推定しないでください。回帰テストには米国とカナダの両方を残します。

## 具体例

`phone.ca-fiction-lower` は CA コンテキストの `(613) 555-0100` から `+16135550100` を期待します。区切り文字を除いた国内番号 10 桁が +1 に続きます。これはカナダのフィクション用予約範囲の下端を使った例で、実在の契約者を示していません。

## 検証する条件

Produce +1 followed by ten national significant digits for the selected US and Canadian reserved-fiction examples.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: US, CA.
- 操作: `e164`.
- ルール改訂: 1
- 期間・版（原文）: NANPA and CNA references accessed 2026-12-10.

- Calling code 1 is shared and does not uniquely identify the United States.
- The fixtures use documented reserved fiction numbers; acceptance does not establish reachability.
- Field punctuation acceptance is project policy.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.ca-fiction-lower](../../../cases/phone-asia-na.json) | `"(613) 555-0100"` | `{"kind":"equals","value":"+16135550100"}` |
| [phone.ca-fiction-upper](../../../cases/phone-asia-na.json) | `"+16135550199"` | `{"kind":"equals","value":"+16135550199"}` |
| [phone.us-parentheses](../../../cases/phone.json) | `"(202) 555-0100"` | `{"kind":"equals","value":"+12025550100"}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 6 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: About the North American Numbering Plan, final two paragraphs](https://www.nanpa.com/about)
  確認日 2026-12-10. Shared +1; ten digits; NXX-NXX-XXXX with N=2-9 and X=0-9.
- [official: What are CO Codes?](https://www.cnac.ca/about/faq.htm)
  確認日 2026-12-10. Defines NXX-NXX-XXXX and uses Canadian area code 613 in its example. N is 2-9; X is 0-9.
- [official: 555 Line Numbers Status](https://www.cnac.ca/other_codes/555/555_line_numbers.htm)
  確認日 2026-12-10. 555-0100 through 555-0199 remain set aside for television and movie use in Canada.
- [policy: Scope](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope)
  確認日 2026-12-10. Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.
- [official: About the North American Numbering Plan](https://nanpa.com/about)
  確認日 2026-12-10. Country code 1 precedes ten-digit NANP numbers.
- [official: 555 Line Numbers: fictitious non-working numbers](https://www.nanpa.com/numbering/555-line-numbers)
  確認日 2026-12-10. 555-0100 through 555-0199 are reserved fictional numbers.
- [standard: 5.1.1 Separators; 3 Syntax](https://www.rfc-editor.org/rfc/rfc3966.html#section-5.1.1)
  確認日 2026-12-10. In tel URIs, hyphens and parentheses are visual separators; spaces are forbidden.
- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  確認日 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.

[ルール一覧](index.md) · [検証結果](../results.md)
