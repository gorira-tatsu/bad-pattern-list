# イタリアの地理的番号に含まれる先頭の 0 を残す

`phone.it-significant-zero` · policy

## なぜ必要か

先頭の 0 は、常に取り除ける国内接頭辞ではありません。対象のイタリアの地理的番号では、+39 の後にも番号の一部として残ります。「先頭の 0 を消して国番号を付ける」処理は、英国で動いても、このケースでは誤った結果になります。

## 実装するときの注意

電話番号は文字列で保持し、国に依存する整形をライブラリに任せます。また、整形と有効性の検査を分けます。短すぎて契約者番号として無効な値でも、解析器が国際表記のような文字列を返すことがあります。この短い合成データは、その違いを実在の番号を作らずに検証するためのものです。

## 具体例

`phone.it-leading-zero-representation` は IT コンテキストの `02000` から `+3902000` を期待します。+39 の直後の 0 が残ることが要点です。同じ入力の `phone.it-too-short` は検証で false を期待します。整形結果が空でないことだけでは、入力を受理できないと分かります。

## 検証する条件

When representing the selected Italian geographic input internationally, retain its initial national significant zero after +39.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: IT.
- 操作: `e164`.
- ルール改訂: 1
- 期間・版（原文）: AGCOM 8/15/CIR Article 7 and dated ITU structural references in the case.

- The deliberately short synthetic input is invalid as a subscriber number despite being representable.
- Successful normalization is not validation, assignment, or reachability.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.it-leading-zero-representation](../../../cases/phone-eu.json) | `"02000"` | `{"kind":"equals","value":"+3902000"}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 2 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: Annex A to decision 8/15/CIR, Article 7(2)-(3)](https://www.agcom.it/sites/default/files/migration/attachment/Allegato%2020-2-2015.pdf)
  確認日 2026-12-10. Geographic numbering includes its initial 0. The 11-digit maximum has a one-extra-digit private-switchboard exception, so the overlength fixture uses 13 national digits.
- [official: AGCOM communication 25 June 2012, numbering table, 02 Milano row, PDF page 3](https://www.itu.int/dms_pub/itu-t/oth/02/02/T020200006B0001PDFE.pdf)
  確認日 2026-12-10. The Milan geographic row lists a six-digit minimum. The short synthetic fixture has only five national digits; no subscriber is represented.
- [official: Dialling Procedures, Italy row; TSB note 3 (15 December 2011 edition)](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-E.164C-2011-PDF-E.pdf)
  確認日 2026-12-10. Historical reference for country code +39 and trunk conventions only; not used as a current allocation inventory.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  確認日 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.

[ルール一覧](index.md) · [検証結果](../results.md)
