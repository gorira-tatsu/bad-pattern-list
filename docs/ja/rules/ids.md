# ルールID一覧

[国・地域から探す](countries.md) · [ルールIDから探す](ids.md)

- [`date.east-asia-calendar-day`](date.east-asia-calendar-day.md) — 東アジアの過去の日付にも当時の規則を使う
- [`date.elapsed-day-duration`](date.elapsed-day-duration.md) — 1日分の経過時間を24時間として加える
- [`date.epoch-milliseconds`](date.epoch-milliseconds.md) — 32ビット境界を越えてepochミリ秒を保持する
- [`date.eu-calendar-day`](date.eu-calendar-day.md) — 欧州の現地時刻で翌日までの長さを求める
- [`date.full-date-gregorian`](date.full-date-gregorian.md) — 書式と暦の両方で日付を検証する
- [`date.lord-howe-calendar-day`](date.lord-howe-calendar-day.md) — ロードハウ島の30分の切り替えを扱う
- [`date.north-america-calendar-day`](date.north-america-calendar-day.md) — 米国・カナダの場所ごとの翌日を計算する
- [`date.utc-calendar-day`](date.utc-calendar-day.md) — UTCの暦の1日を基準として測る
- [`email.ascii-mailbox-syntax`](email.ascii-mailbox-syntax.md) — 採用したASCIIメールアドレス構文を検証する
- [`email.dns-label-length`](email.dns-label-length.md) — メールドメイン内の各DNSラベルを確認する
- [`email.smtp-domain-label-syntax`](email.smtp-domain-label-syntax.md) — SMTPのドメインラベルで文字の位置を検証する
- [`email.smtp-local-length`](email.smtp-local-length.md) — メールのローカル部を64オクテットで区切る
- [`email.smtp-path-length`](email.smtp-path-length.md) — SMTPのパス全体の長さを確認する
- [`email.smtp-quoted-local`](email.smtp-quoted-local.md) — SMTPの引用符付きローカル部と制御文字を区別する
- [`name.nonempty-code-units`](name.nonempty-code-units.md) — 空白を削除せず、空文字かどうかを調べる
- [`name.preserve-original`](name.preserve-original.md) — 入力された文字列をそのまま保持する
- [`phone.cn-mobile-length`](phone.cn-mobile-length.md) — 中国の対象モバイル接頭辞の国内有効桁数を検証する
- [`phone.de-area-subscriber`](phone.de-area-subscriber.md) — ドイツの市外局番だけの入力を拒否する
- [`phone.e164-geographic-length`](phone.e164-geographic-length.md) — E.164 の対象番号を国番号込みで最大 15 桁に制限する
- [`phone.es-geographic-length`](phone.es-geographic-length.md) — スペインの対象地理的番号を 9 桁で検証する
- [`phone.eu-trunk-representation`](phone.eu-trunk-representation.md) — 対象の欧州番号から国内接頭辞を除く
- [`phone.fr-selected-length`](phone.fr-selected-length.md) — フランスの対象国内番号が一桁欠けた場合を拒否する
- [`phone.full-field-validation`](phone.full-field-validation.md) — 電話番号欄全体が空でなく番号であることを検証する
- [`phone.fullwidth-digits`](phone.fullwidth-digits.md) — 方針として全角数字の電話番号入力を受け付ける
- [`phone.gb-e164-representation`](phone.gb-e164-representation.md) — 英国の国内表記を国際表記へ変換する
- [`phone.gb-numbering-shape`](phone.gb-numbering-shape.md) — 英国番号の構造と契約者部分の有無を確認する
- [`phone.hk-category-length`](phone.hk-category-length.md) — 香港のサービス区分ごとに対象桁数を確認する
- [`phone.ie-mobile-length`](phone.ie-mobile-length.md) — アイルランドの対象携帯番号の契約者部分を検証する
- [`phone.it-geographic-length`](phone.it-geographic-length.md) — イタリアの通常上限と交換機の例外を区別する
- [`phone.it-significant-zero`](phone.it-significant-zero.md) — イタリアの地理的番号に含まれる先頭の 0 を残す
- [`phone.nanp-e164-representation`](phone.nanp-e164-representation.md) — 米国とカナダの番号を +1 の国際表記へ変換する
- [`phone.nanp-structure`](phone.nanp-structure.md) — 北米番号計画の桁数と各コードの先頭数字を検証する
- [`phone.national-display`](phone.national-display.md) — 国内向けの表示形式を明示して整形する
- [`phone.nl-geographic-length`](phone.nl-geographic-length.md) — オランダの対象国内表記を接頭辞込みで数える
- [`phone.tw-geographic-length`](phone.tw-geographic-length.md) — 台湾の地域別の国内有効桁数を確認する
