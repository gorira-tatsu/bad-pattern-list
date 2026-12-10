# 英国の国内表記を国際表記へ変換する

`phone.gb-e164-representation` · policy

## なぜ必要か

国内番号の先頭に国番号を付けるだけでは、正しく変換できません。ここで扱う英国の番号では、先頭の 0 は国内発信に使う接頭辞です。+44 の後にも残すと、期待する国際表記と異なります。一方、途中や末尾の 0 まで削除すると番号そのものを壊します。

## 実装するときの注意

国内表記を解析するときは GB の国コンテキストを指定します。値は文字列で保持し、アプリケーションが受け付けると決めた区切り文字だけを許容して、国別の整形をライブラリに任せます。ここでは空白とハイフンを受け付けますが、同じ文字列がそのまま tel URI の構文に適合するという意味ではありません。

## 具体例

`phone.uk-national` は `020 7946 0018` から `+442079460018` を期待します。国内接頭辞の 0 だけがなくなり、有効数字はすべて残ります。Ofcom のドラマ用予約範囲にある例なので、この変換の成功は契約者の存在や所有権、通話の到達性を証明しません。

## 検証する条件

Accept the declared field separators and produce +44 followed by national significant digits, excluding the national trunk prefix 0.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: GB.
- 操作: `e164`.
- ルール改訂: 1
- 期間・版（原文）: Selected UK fixtures; E.164 February 2026 and cited Ofcom plan/drama ranges; 2017 notification is structural background.

- Exact field acceptance is a project policy, not tel URI grammar.
- Formatting does not establish subscriber assignment, ownership, or reachability.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.uk-international](../../../cases/phone.json) | `"+442079460018"` | `{"kind":"equals","value":"+442079460018"}` |
| [phone.uk-national](../../../cases/phone.json) | `"020 7946 0018"` | `{"kind":"equals","value":"+442079460018"}` |
| [phone.uk-hyphens](../../../cases/phone.json) | `"020-7946-0018"` | `{"kind":"equals","value":"+442079460018"}` |
| [phone.uk-mobile](../../../cases/phone.json) | `"07700 900123"` | `{"kind":"equals","value":"+447700900123"}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 8 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: Telephone Service: United Kingdom +44, Communication of 10.I.2017](https://www.ituob.org/issues/1117-en/)
  確認日 2026-12-10. Ofcom identifies UK country code 44 and ten-digit mobile national significant numbers.
- [official: Geographic area: London; Notes](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama)
  確認日 2026-12-10. 020 7946 0000-0999 is a reserved drama range.
- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  確認日 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.
- [official: B2.1-B2.2; Appendix A, London](https://www.ofcom.org.uk/siteassets/resources/documents/phones-telecoms-and-internet/information-for-industry/numbering/other/national-numbering-plan.pdf?v=401943#page=17)
  確認日 2026-12-10. UK numbers normally have ten digits excluding national prefix 0; 020 identifies London.
- [standard: ITU-T E.164 (02/2026), 7.3.2](https://www.itu.int/rec/dologin_pub.asp?id=T-REC-E.164-202602-I!!PDF-E&lang=e&type=items)
  確認日 2026-12-10. The national trunk prefix is excluded from the international number.
- [standard: 5.1.1 Separators; 3 Syntax](https://www.rfc-editor.org/rfc/rfc3966.html#section-5.1.1)
  確認日 2026-12-10. In tel URIs, hyphens and parentheses are visual separators; spaces are forbidden.
- [official: Other telephone numbers: Mobile; Notes](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama)
  確認日 2026-12-10. 07700 900000-900999 is a reserved drama range.

[ルール一覧](index.md) · [検証結果](../results.md)
