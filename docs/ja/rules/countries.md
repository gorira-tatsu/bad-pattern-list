# 国・地域からルールを探す

国別のケースがあるルールだけを載せています。各国のあらゆるルールを網羅した一覧ではありません。

[オーストラリア (AU)](#au) · [カナダ (CA)](#ca) · [中国 (CN)](#cn) · [ドイツ (DE)](#de) · [スペイン (ES)](#es) · [フランス (FR)](#fr) · [英国 (GB)](#gb) · [香港 (HK)](#hk) · [アイルランド (IE)](#ie) · [イタリア (IT)](#it) · [日本 (JP)](#jp) · [オランダ (NL)](#nl) · [台湾 (TW)](#tw) · [米国 (US)](#us)

## AU

**オーストラリア**

- [ロードハウ島の30分の切り替えを扱う](date.lord-howe-calendar-day.md) — `date.lord-howe-calendar-day`

## CA

**カナダ**

- [米国・カナダの場所ごとの翌日を計算する](date.north-america-calendar-day.md) — `date.north-america-calendar-day`
- [米国とカナダの番号を +1 の国際表記へ変換する](phone.nanp-e164-representation.md) — `phone.nanp-e164-representation`
- [北米番号計画の桁数と各コードの先頭数字を検証する](phone.nanp-structure.md) — `phone.nanp-structure`

## CN

**中国**

- [東アジアの過去の日付にも当時の規則を使う](date.east-asia-calendar-day.md) — `date.east-asia-calendar-day`
- [中国の対象モバイル接頭辞の国内有効桁数を検証する](phone.cn-mobile-length.md) — `phone.cn-mobile-length`

## DE

**ドイツ**

- [欧州の現地時刻で翌日までの長さを求める](date.eu-calendar-day.md) — `date.eu-calendar-day`
- [対象の欧州番号から国内接頭辞を除く](phone.eu-trunk-representation.md) — `phone.eu-trunk-representation`
- [ドイツの市外局番だけの入力を拒否する](phone.de-area-subscriber.md) — `phone.de-area-subscriber`

## ES

**スペイン**

- [欧州の現地時刻で翌日までの長さを求める](date.eu-calendar-day.md) — `date.eu-calendar-day`
- [スペインの対象地理的番号を 9 桁で検証する](phone.es-geographic-length.md) — `phone.es-geographic-length`

## FR

**フランス**

- [欧州の現地時刻で翌日までの長さを求める](date.eu-calendar-day.md) — `date.eu-calendar-day`
- [対象の欧州番号から国内接頭辞を除く](phone.eu-trunk-representation.md) — `phone.eu-trunk-representation`
- [フランスの対象国内番号が一桁欠けた場合を拒否する](phone.fr-selected-length.md) — `phone.fr-selected-length`

## GB

**英国**

- [英国の国内表記を国際表記へ変換する](phone.gb-e164-representation.md) — `phone.gb-e164-representation`
- [国内向けの表示形式を明示して整形する](phone.national-display.md) — `phone.national-display`
- [方針として全角数字の電話番号入力を受け付ける](phone.fullwidth-digits.md) — `phone.fullwidth-digits`
- [英国番号の構造と契約者部分の有無を確認する](phone.gb-numbering-shape.md) — `phone.gb-numbering-shape`

## HK

**香港**

- [東アジアの過去の日付にも当時の規則を使う](date.east-asia-calendar-day.md) — `date.east-asia-calendar-day`
- [香港のサービス区分ごとに対象桁数を確認する](phone.hk-category-length.md) — `phone.hk-category-length`

## IE

**アイルランド**

- [欧州の現地時刻で翌日までの長さを求める](date.eu-calendar-day.md) — `date.eu-calendar-day`
- [対象の欧州番号から国内接頭辞を除く](phone.eu-trunk-representation.md) — `phone.eu-trunk-representation`
- [アイルランドの対象携帯番号の契約者部分を検証する](phone.ie-mobile-length.md) — `phone.ie-mobile-length`

## IT

**イタリア**

- [欧州の現地時刻で翌日までの長さを求める](date.eu-calendar-day.md) — `date.eu-calendar-day`
- [イタリアの地理的番号に含まれる先頭の 0 を残す](phone.it-significant-zero.md) — `phone.it-significant-zero`
- [イタリアの通常上限と交換機の例外を区別する](phone.it-geographic-length.md) — `phone.it-geographic-length`

## JP

**日本**

- [東アジアの過去の日付にも当時の規則を使う](date.east-asia-calendar-day.md) — `date.east-asia-calendar-day`
- [日本の法人番号の桁数とチェック桁](identifier.jp-corporate-checksum.md) — `identifier.jp-corporate-checksum`

## NL

**オランダ**

- [欧州の現地時刻で翌日までの長さを求める](date.eu-calendar-day.md) — `date.eu-calendar-day`
- [オランダの対象国内表記を接頭辞込みで数える](phone.nl-geographic-length.md) — `phone.nl-geographic-length`

## TW

**台湾**

- [東アジアの過去の日付にも当時の規則を使う](date.east-asia-calendar-day.md) — `date.east-asia-calendar-day`
- [台湾の地域別の国内有効桁数を確認する](phone.tw-geographic-length.md) — `phone.tw-geographic-length`

## US

**米国**

- [米国・カナダの場所ごとの翌日を計算する](date.north-america-calendar-day.md) — `date.north-america-calendar-day`
- [米国とカナダの番号を +1 の国際表記へ変換する](phone.nanp-e164-representation.md) — `phone.nanp-e164-representation`
- [国内向けの表示形式を明示して整形する](phone.national-display.md) — `phone.national-display`
- [北米番号計画の桁数と各コードの先頭数字を検証する](phone.nanp-structure.md) — `phone.nanp-structure`

## 地域共通

- [入力された文字列をそのまま保持する](name.preserve-original.md) — `name.preserve-original`
- [空白を削除せず、空文字かどうかを調べる](name.nonempty-code-units.md) — `name.nonempty-code-units`
- [書式と暦の両方で日付を検証する](date.full-date-gregorian.md) — `date.full-date-gregorian`
- [1日分の経過時間を24時間として加える](date.elapsed-day-duration.md) — `date.elapsed-day-duration`
- [UTCの暦の1日を基準として測る](date.utc-calendar-day.md) — `date.utc-calendar-day`
- [電話番号欄全体が空でなく番号であることを検証する](phone.full-field-validation.md) — `phone.full-field-validation`
- [E.164 の対象番号を国番号込みで最大 15 桁に制限する](phone.e164-geographic-length.md) — `phone.e164-geographic-length`
- [採用したASCIIメールアドレス構文を検証する](email.ascii-mailbox-syntax.md) — `email.ascii-mailbox-syntax`
- [メールのローカル部を64オクテットで区切る](email.smtp-local-length.md) — `email.smtp-local-length`
- [SMTPのパス全体の長さを確認する](email.smtp-path-length.md) — `email.smtp-path-length`
- [メールドメイン内の各DNSラベルを確認する](email.dns-label-length.md) — `email.dns-label-length`
- [32ビット境界を越えてepochミリ秒を保持する](date.epoch-milliseconds.md) — `date.epoch-milliseconds`
- [SMTPの引用符付きローカル部と制御文字を区別する](email.smtp-quoted-local.md) — `email.smtp-quoted-local`
- [SMTPのドメインラベルで文字の位置を検証する](email.smtp-domain-label-syntax.md) — `email.smtp-domain-label-syntax`
- [JSONの整数値を丸めずに保持する](json.exact-integer-value.md) — `json.exact-integer-value`
- [十進数を二進数に変換せず加算する](decimal.exact-addition.md) — `decimal.exact-addition`
- [丸めの境界でどちらを選ぶか明示する](decimal.nearest-ties.md) — `decimal.nearest-ties`
- [切り捨ての方向を負数でも区別する](decimal.toward-zero.md) — `decimal.toward-zero`
- [LEI の文字形式とチェック桁](identifier.lei-roc-checksum.md) — `identifier.lei-roc-checksum`
- [CSVの引用符内の区切り文字を保持する](csv.quoted-fields.md) — `csv.quoted-fields`
- [CSVの値を文字列として保持する](csv.preserve-field-text.md) — `csv.preserve-field-text`
- [末尾の改行と空レコードを区別する](csv.record-terminator.md) — `csv.record-terminator`

CLI の --region は指定国のみを選びます。地域共通のケースを含める場合は --include-global を付けます。
