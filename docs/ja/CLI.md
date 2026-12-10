# CLI の使い方

インストール方法は [はじめ方](getting-started.md) を参照してください。以下は利用するプロジェクトで実行します。結果は標準出力、診断メッセージは標準エラー出力へ出ます。

## 比較する対象を選ぶ

```sh
npx bpl doctor --format markdown
npx bpl list
npx bpl run --domain name --adapter native-json
npx bpl run --region CA --domain date --adapter temporal,luxon
npx bpl run --case date.epoch-2038-after --adapter native-date --strict
```

`--domain` は分野、`--adapter` は比較する実装、`--case` はケース ID で絞ります。オプションを組み合わせると、すべての条件を満たすケースが対象になります。未導入のアダプターを指定すると `unsupported` になり、成功した比較には数えません。

国・地域は `--region CA,US` のように指定します。カンマ区切りは「いずれかの国」を意味し、国を限定しないケースは `--include-global` を付けたときだけ加わります。電話番号の `probe --country GB` は解析時の国設定であり、ケースを国別に絞る `--region` とは別です。

## ファイルや標準入力を渡す

```sh
npx bpl run my-cases.json --adapter native-json
npx bpl cases --domain name --format ndjson \
  | npx bpl run - --input-format ndjson --adapter native-json
```

`run` はケース定義を受け取ります。単なる文字列を観察したいときは `probe` を使います。

```sh
printf '%s\n' 'Sora' 'Null' \
  | npx bpl probe - --domain name --input-format lines --adapter native-json
```

| 入力形式 | 渡すもの |
| --- | --- |
| `json`（既定） | ケースまたはケースの配列。`probe` は文字列または文字列の配列 |
| `ndjson` | 1行につき1つの JSON ケース。`probe` は1行につき1つの JSON 文字列 |
| `lines` | `probe` 専用。1行をそのまま文字列として扱う |

`lines` は空行を飛ばし、前後の空白は残します。空文字や改行を含む文字列は JSON で渡してください。

curl を使う場合は HTTP エラーとパイプ途中の失敗も検出します。次の例は Bash など `pipefail` 対応のシェル用です。

```sh
set -o pipefail
curl -fsSL https://raw.githubusercontent.com/gorira-tatsu/bad-pattern-list/main/cases/name.json \
  | npx bpl run - --adapter native-json
```

再現性が必要な実行では、URL の `main` をコミット SHA に置き換えます。取得した値はレポートに残るため、個人情報を含む入力の公開には注意してください。

## ケースを追加する

```sh
npx bpl template --domain name --output draft.json
# draft.json の ID、入力、期待値、説明、出典を編集する
npx bpl validate draft.json
npx bpl import draft.json --into local-cases
npx bpl run local-cases --adapter native-json
```

出典には URL だけでなく、どの節のどの説明が期待値を裏付けるかを残します。独自のルール台帳は `--rules my-rules.json` で指定できます。詳しい検査内容は [lint リファレンス（英語）](../LINT.md) を参照してください。

## 結果と終了コードを扱う

```sh
npx bpl run --domain name --adapter native-json --output results/current.json
npx bpl diff results/before.json results/current.json --strict
```

| 終了コード | 意味 |
| --- | --- |
| `0` | 指定した方針で処理が完了。通常モードでは不一致・未対応・期待値未確定を含むことがある |
| `1` | `--strict` で一致以外を検出。厳密な差分比較では変更を検出 |
| `2` | 入力・オプション・ファイル操作の問題、または実行エラー |

自動化では終了コードだけでなく各行の状態も読みます。結果の意味は [結果の読み方](results.md) にまとめています。

## AI エージェントから使う

```sh
npx bpl run --adapter zdo --error-format json
```

この例では未知のアダプターに対する `BPL_UNKNOWN_ADAPTER`、説明、修正候補が JSON で標準エラー出力へ出ます。候補のコマンドは自動実行されません。導入状況は `doctor` で確認できます。

## 並列数を調整する

```sh
npx bpl run --domain date --adapter native-date --jobs 2 --timeout-ms 5000
```

`--jobs` は 1〜16、既定は利用可能な並列数と 4 の小さい方です。`--jobs 1` で順番に実行できます。各比較は別の Worker で動き、完了順にかかわらずレポートの順序は一定です。タイムアウトの既定値は実行開始から3秒で、待ち行列の時間は含みません。

全オプションと実行制限は [CLI リファレンス（英語）](../CLI.md) にあります。
