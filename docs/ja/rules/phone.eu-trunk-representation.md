# 対象の欧州番号から国内接頭辞を除く

`phone.eu-trunk-representation` · policy

## なぜ必要か

先頭の 0 は、番号の有効数字ではなく国内発信用の接頭辞である場合があります。ただし「欧州の番号は先頭の 0 を削除する」という一括処理も誤りです。イタリアの地理的番号には、その 0 を残す例があります。大陸単位の文字列置換ではなく、国別の番号計画が必要です。

## 実装するときの注意

国コンテキストを明示して整形します。このルールは、選択したドイツ、フランス、アイルランドの入力を対象にします。誤った一般化を防ぐため、イタリアの 0 を保存するケースも一緒にテストします。ライブラリへ渡す前に機械的に数字を削除したり、整形できたことを有効な契約者番号の証明にしたりしないでください。

## 具体例

`phone.de-drama-first` は DE コンテキストの `030 23125 000` から `+493023125000` を期待します。消えるのは国内接頭辞の 0 と許可された区切りだけです。末尾の 0 は有効数字なので残します。出典が保証するのはベルリンのドラマ用予約範囲のこの端点です。

## 検証する条件

For the selected German, French, and Irish fixtures, remove national trunk 0 and emit the cited country code with national significant digits.

条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。

## 適用範囲と制限

- 国・地域: DE, FR, IE.
- 操作: `e164`.
- ルール改訂: 1
- 期間・版（原文）: DE drama reference accessed 2026-12-10; FR plan version January 1, 2026; IE ComReg 2024 R4; ITU 2011 used for structural dialing conventions only.

- This is not a rule that every European initial zero must be removed.
- The selected endpoints are reserved fiction ranges; a different allocation needs its own evidence.
- Normalization alone does not establish validity or reachability.

期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。

## テスト例

入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。

| ケース | 入力 | 期待値 |
| --- | --- | --- |
| [phone.de-drama-first](../../../cases/phone-eu.json) | `"030 23125 000"` | `{"kind":"equals","value":"+493023125000"}` |
| [phone.de-drama-last](../../../cases/phone-eu.json) | `"030 23125 999"` | `{"kind":"equals","value":"+493023125999"}` |
| [phone.fr-drama-first](../../../cases/phone-eu.json) | `"01 99 00 00 00"` | `{"kind":"equals","value":"+33199000000"}` |
| [phone.fr-drama-last](../../../cases/phone-eu.json) | `"01 99 00 99 99"` | `{"kind":"equals","value":"+33199009999"}` |
| [phone.ie-mobile-drama-first](../../../cases/phone-eu.json) | `"089 011 0000"` | `{"kind":"equals","value":"+353890110000"}` |
| [phone.ie-mobile-drama-last](../../../cases/phone-eu.json) | `"089 011 0999"` | `{"kind":"equals","value":"+353890110999"}` |

## 実際に不一致になった例

公開済みスナップショット 2026-12-10 では、このルールは 12 比較中、不一致 0 件・対象外 0 件でした。

このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。

[版と設定を含む完全な結果](../../comparisons/latest.md).

## 設計ガイドの使い方

下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。

## 出典

- [official: Ortsnetzrufnummern, Berlin row](https://bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/DramaNumbers/artikel.html)
  確認日 2026-12-10. Berlin drama range: (0)30 23125 000 through 999; permanently not assigned to subscribers.
- [official: Dialling Procedures, Germany row; TSB note 3 (15 December 2011 edition)](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-E.164C-2011-PDF-E.pdf)
  確認日 2026-12-10. Historical reference for country code +49 and trunk conventions only; not used as a current allocation inventory.
- [policy: Operation contract](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-eu.md#operation-contract)
  確認日 2026-12-10. Normalization is representation, not validity or reachability; spaces are accepted by project field policy.
- [official: Annex 1, plan version 1 January 2026, Numéros pour œuvres audiovisuelles, printed pages 54-55/67; general number formats](https://www.arcep.fr/uploads/tx_gsavis/25-2215.pdf)
  確認日 2026-12-10. The 01 99 00 root is reserved for audiovisual fiction. Metropolitan international notation uses +33 without the national prefix 0.
- [official: Appendix 10, Table 3, 089 row, page 65/91](https://www.comreg.ie/media/2024/04/ComReg-15136R4.pdf)
  確認日 2026-12-10. 089 subscriber numbers have seven digits; 089 011 0000 through 089 011 0999 are reserved for drama. Eight-digit mailbox numbers are a separate category.
- [official: Dialling Procedures, Ireland row; TSB note 3 (15 December 2011 edition)](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-E.164C-2011-PDF-E.pdf)
  確認日 2026-12-10. Historical reference for country code +353 and trunk conventions only; not used as a current allocation inventory.

[ルール一覧](index.md) · [検証結果](../results.md)
