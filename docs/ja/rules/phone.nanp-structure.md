# 北米番号計画の桁数と各コードの先頭数字を検証する

`phone.nanp-structure` · official

## なぜ必要か

通常の米国・カナダ番号は、10 桁あればよいわけではありません。NANP は、市外局番と交換局コードのそれぞれの先頭を 2〜9 に制限します。長さだけを確認する正規表現では、各部分の制約に違反する番号を受理してしまいます。

## 実装するときの注意

合計の桁数だけでなく、国別の構成要素を検査します。+1 を米国専用とみなさず、維持されている番号メタデータを使います。市外局番と交換局コードの境界を別々にテストすると、どちらを見逃したのか判断できます。緊急用短縮番号や特殊な発信サービスは、この通常番号のルールの対象外です。

## 具体例

`phone.ca-invalid-exchange` は `+16131550100` に false を期待します。+1 の後の市外局番は 613 ですが、交換局コード 155 は許可されない 1 で始まります。国内部分が 10 桁でも拒否します。false は構造上の結果です。この検査を通っても割当、所有権、到達性は保証されません。

## 検証する条件

For conventional US or Canadian numbers, require ten national digits and an initial digit 2-9 in both the area and exchange codes.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: US, CA.
- 操作: `validate`.
- ルール改訂: 1
- 期間・版（原文）: NANPA/CNA structural references accessed 2026-12-10.

- Correct length and NXX form are necessary but not sufficient for assignment or reachability.
- Short codes and special dialing services are outside these fixtures.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.ca-invalid-exchange](../../../cases/phone-asia-na.json) | `"+16131550100"` | `{"kind":"equals","value":false}` |
| [phone.us-invalid-area-leading-one](../../../cases/phone-asia-na.json) | `"+11025550100"` | `{"kind":"equals","value":false}` |
| [phone.us-invalid-exchange-leading-one](../../../cases/phone-asia-na.json) | `"+12021550100"` | `{"kind":"equals","value":false}` |
| [phone.us-national-one-short](../../../cases/phone-asia-na.json) | `"+1202555010"` | `{"kind":"equals","value":false}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 8 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

このルールで受け付けない入力の例:

- [phone.ca-invalid-exchange](../../../cases/phone-asia-na.json): `"+16131550100"` → `false`
- [phone.us-invalid-area-leading-one](../../../cases/phone-asia-na.json): `"+11025550100"` → `false`
- [phone.us-invalid-exchange-leading-one](../../../cases/phone-asia-na.json): `"+12021550100"` → `false`

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: What are CO Codes?](https://www.cnac.ca/about/faq.htm)
  確認日 2026-12-10. Defines NXX-NXX-XXXX and uses Canadian area code 613 in its example. N is 2-9; X is 0-9.
- [official: About the North American Numbering Plan, final two paragraphs](https://www.nanpa.com/about)
  確認日 2026-12-10. Shared +1; ten digits; NXX-NXX-XXXX with N=2-9 and X=0-9.
- [policy: Scope](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope)
  確認日 2026-12-10. Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.

[ルール一覧](index.md) · [検証結果](../results.md)
