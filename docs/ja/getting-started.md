# はじめ方

Node.js 22 または 24 を使います。まず、ほかの比較ライブラリを追加せずに、本体だけで実行してみましょう。

## 1. インストールする

利用するプロジェクトのディレクトリで実行します。

```sh
npm install --save-dev bad-pattern-list
npx bpl doctor
```

`doctor` は導入済みのライブラリとバージョンを調べます。不足しているパッケージにはインストール例を表示しますが、自動ではインストールしません。

## 2. 最初の比較を実行する

```sh
npx bpl run --domain name --adapter native-json --format markdown
```

氏名の文字列を JSON に変換して戻したとき、元の文字列が保たれるかなどを確認します。名前の「本物らしさ」や、人名としての妥当性を判定する機能ではありません。

結果の `match` は期待値との一致、`mismatch` は不一致です。詳しくは [結果の読み方](results.md) を参照してください。

## 3. 必要なライブラリを追加する

カナダの日付ケースを Temporal と Luxon で比べる例です。ここでは測定済みのバージョンを固定しています。

```sh
npm install --save-dev --save-exact @js-temporal/polyfill@0.5.1 luxon@3.7.2
npx bpl run --region CA --domain date --adapter temporal,luxon --format markdown
```

`--region CA` はカナダと明記されたケースだけを選びます。国を限定しないケースも加える場合は `--include-global` を付けます。国別の件数は、その国の全ルールを網羅しているという意味ではありません。

## 4. 自分の入力を試す

Bash などで文字列を標準入力へ渡せます。

```sh
printf '%s\n' 'Sora' 'Null' 'Zoë Example' \
  | npx bpl probe - --domain name --input-format lines --adapter native-json
```

`probe` は観察用です。期待値をまだ決めていないため、結果は `unresolved` になります。正しいかどうかの判定を付けたいときは、[CLI の使い方](CLI.md) に沿ってケースを作ります。

## 5. CI で使う

```sh
npx bpl lint --strict
npx bpl run --domain name --adapter native-json --strict --output results/names.json
```

`lint` はケースとルールの紐付け、適用範囲、出典などを検査します。アプリケーションのソースコードを解析する linter ではありません。比較に `--strict` を付けると、不一致・未対応・期待値未確定を終了コード 1 として扱えます。

次は [CLI の使い方](CLI.md)、または [TypeScript API](API.md) へ進んでください。
