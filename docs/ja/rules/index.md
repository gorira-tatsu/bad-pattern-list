[国・地域から探す](countries.md) · [ルールIDから探す](ids.md)

# ルールを読む

44のルールを分野別に読めます。それぞれのページに、理由・具体例・実装上の注意・出典をまとめています。

テストが一致しても、その国のすべての値を検証できるとは限りません。各ルールの適用範囲を確認してください。

## CSVの文字列テーブル

- [CSVの引用符内の区切り文字を保持する](csv.quoted-fields.md)
- [CSVの値を文字列として保持する](csv.preserve-field-text.md)
- [末尾の改行と空レコードを区別する](csv.record-terminator.md)

## JSONの整数精度

- [JSONの整数値を丸めずに保持する](json.exact-integer-value.md)

## 小数の計算と丸め

- [十進数を二進数に変換せず加算する](decimal.exact-addition.md)
- [丸めの境界でどちらを選ぶか明示する](decimal.nearest-ties.md)
- [切り捨ての方向を負数でも区別する](decimal.toward-zero.md)

## 法人識別子

- [LEI の文字形式とチェック桁](identifier.lei-roc-checksum.md)
- [日本の法人番号の桁数とチェック桁](identifier.jp-corporate-checksum.md) — JP

## 電話番号

- [英国の国内表記を国際表記へ変換する](phone.gb-e164-representation.md) — GB
- [米国とカナダの番号を +1 の国際表記へ変換する](phone.nanp-e164-representation.md) — US, CA
- [対象の欧州番号から国内接頭辞を除く](phone.eu-trunk-representation.md) — DE, FR, IE
- [イタリアの地理的番号に含まれる先頭の 0 を残す](phone.it-significant-zero.md) — IT
- [国内向けの表示形式を明示して整形する](phone.national-display.md) — GB, US
- [方針として全角数字の電話番号入力を受け付ける](phone.fullwidth-digits.md) — GB
- [電話番号欄全体が空でなく番号であることを検証する](phone.full-field-validation.md)
- [E.164 の対象番号を国番号込みで最大 15 桁に制限する](phone.e164-geographic-length.md)
- [英国番号の構造と契約者部分の有無を確認する](phone.gb-numbering-shape.md) — GB
- [北米番号計画の桁数と各コードの先頭数字を検証する](phone.nanp-structure.md) — US, CA
- [中国の対象モバイル接頭辞の国内有効桁数を検証する](phone.cn-mobile-length.md) — CN
- [香港のサービス区分ごとに対象桁数を確認する](phone.hk-category-length.md) — HK
- [台湾の地域別の国内有効桁数を確認する](phone.tw-geographic-length.md) — TW
- [ドイツの市外局番だけの入力を拒否する](phone.de-area-subscriber.md) — DE
- [フランスの対象国内番号が一桁欠けた場合を拒否する](phone.fr-selected-length.md) — FR
- [アイルランドの対象携帯番号の契約者部分を検証する](phone.ie-mobile-length.md) — IE
- [イタリアの通常上限と交換機の例外を区別する](phone.it-geographic-length.md) — IT
- [スペインの対象地理的番号を 9 桁で検証する](phone.es-geographic-length.md) — ES
- [オランダの対象国内表記を接頭辞込みで数える](phone.nl-geographic-length.md) — NL

## 日付と時刻

- [書式と暦の両方で日付を検証する](date.full-date-gregorian.md)
- [1日分の経過時間を24時間として加える](date.elapsed-day-duration.md)
- [欧州の現地時刻で翌日までの長さを求める](date.eu-calendar-day.md) — DE, FR, IT, ES, NL, IE
- [米国・カナダの場所ごとの翌日を計算する](date.north-america-calendar-day.md) — US, CA
- [東アジアの過去の日付にも当時の規則を使う](date.east-asia-calendar-day.md) — CN, HK, TW, JP
- [ロードハウ島の30分の切り替えを扱う](date.lord-howe-calendar-day.md) — AU
- [UTCの暦の1日を基準として測る](date.utc-calendar-day.md)
- [32ビット境界を越えてepochミリ秒を保持する](date.epoch-milliseconds.md)

## 氏名

- [入力された文字列をそのまま保持する](name.preserve-original.md)
- [空白を削除せず、空文字かどうかを調べる](name.nonempty-code-units.md)

## メールアドレス

- [採用したASCIIメールアドレス構文を検証する](email.ascii-mailbox-syntax.md)
- [メールのローカル部を64オクテットで区切る](email.smtp-local-length.md)
- [SMTPのパス全体の長さを確認する](email.smtp-path-length.md)
- [メールドメイン内の各DNSラベルを確認する](email.dns-label-length.md)
- [SMTPの引用符付きローカル部と制御文字を区別する](email.smtp-quoted-local.md)
- [SMTPのドメインラベルで文字の位置を検証する](email.smtp-domain-label-syntax.md)

## 更新するには

`rules/catalog.json` とケースを更新し、英語・日本語の `docs/rule-notes/` 解説を揃えてから `node scripts/update-rules.mjs` を実行します。ルールの意味を変える場合は、既存の期待値を黙って上書きしないでください。

[共通ルール台帳](../../../rules/catalog.json)
