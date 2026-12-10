# API と軽量 import

本体は TypeScript の型定義を含む ESM パッケージです。比較を実行する場合と、データだけを使う場合で import 先を選べます。別パッケージを追加する必要はありません。

## ケースだけを取り込む

```ts
import { getCases, getRules } from 'bad-pattern-list/data';

const cases = await getCases();
const rules = await getRules();
const canadianDates = cases.filter(
  c => c.domain === 'date' && c.countries.includes('CA'),
);
```

`data` は比較処理やアダプターを読み込みません。JSON ファイルの読み込みには Node.js を使います。既存のテストへ組み込む例は [integration recipes（英語）](../INTEGRATIONS.md) にあります。

特定のケースファイルだけを固定して使うこともできます。

```ts
import names from 'bad-pattern-list/cases/name.json' with { type: 'json' };
```

## ライブラリを比較する

```ts
import { getCases } from 'bad-pattern-list/data';
import { runCases } from 'bad-pattern-list';

const cases = (await getCases()).filter(c => c.domain === 'name');
const report = await runCases(cases, {
  adapters: ['native-json'],
  concurrency: 2,
  timeoutMs: 3000,
});

console.log(report.summary);
```

比較ライブラリは必要なものだけ導入します。たとえば `adapters: ['temporal', 'luxon']` を指定する場合は `@js-temporal/polyfill` と `luxon` が必要です。未導入の指定は `unsupported` になり、暗黙にインストールされることはありません。

`runCases` はレポートを返すだけで、標準出力や `process.exitCode` を変更しません。入力の不備は Promise の拒否、ライブラリの実行エラーは結果行の `execution-error` になります。どの状態で自分のテストを失敗にするかは呼び出し側で決めます。

## メモリ上のデータを検証する

```ts
import { parseCases, parseRules, lintCases } from 'bad-pattern-list/validation';

const cases = parseCases(caseJson);
const rules = parseRules(ruleJson);
const findings = lintCases(cases, rules);
```

`caseJson` と `ruleJson` には、読み込んだ自分のデータを渡します。`validation` は Node.js 固有 API や外部パッケージを実行時に import しません。ケースの型や出典項目の検証と、ルールの紐付け・適用範囲の検査に使えます。

## 使い分け

| import 先 | 用途 |
| --- | --- |
| `bad-pattern-list/data` | 同梱ケースとルールを読み込む。Node.js 用 |
| `bad-pattern-list/validation` | 渡されたデータを検証する。Node.js 固有 API への依存なし |
| `bad-pattern-list` | Worker を使った比較を含む API 全体。Node.js 用 |

`concurrency` は 1〜16、`timeoutMs` は 1〜60,000 の整数です。ケース ID・ルール ID・期待値は更新時に確認してください。依存ライブラリの更新で結果が変わっても、期待値を自動で書き換える設計にはしていません。

全 export は [API ガイド（英語）](../API.md)、詳細な型は [自動生成リファレンス（英語）](https://gorira-tatsu.github.io/bad-pattern-list/api/index.html) を参照してください。
