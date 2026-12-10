# CIとnpm公開

PRではコード・ケース・ドキュメントを確認し、npm公開は別のワークフローで実行します。mainへのマージだけではnpmへ公開しません。

| ワークフロー | 確認する内容 |
| --- | --- |
| Test and compare | Node.js 22/24、ケースのlint、配布パッケージの動作 |
| Version compatibility | 旧版を含むライブラリの比較、実際に使った版とハッシュ |
| Documentation | Jekyll・TypeDoc・リンク。mainからPagesへ公開 |
| npm release | 配布候補の検証と、指定した場合だけnpm公開 |

## まず公開せずに試す

[Actionsのnpm release](https://github.com/gorira-tatsu/bad-pattern-list/actions/workflows/release.yml)で **Run workflow** を選び、**publishをオフ**のまま実行します。テストが通ると、配布用tarball・ファイル一覧・SHA-256を含む `npm-release-candidate` を取得できます。

配布物は1回だけ作成し、その同じファイルを別のプロジェクトへインストールして確認します。公開ジョブも同じファイルのハッシュを確認してから送信します。ドライランではnpmの公開権限までは確認できません。

## 公開する

新しい版番号と変更履歴をmainへ反映した後、mainから **publishをオン**にして実行するか、版番号と一致する `v0.2.0` のようなタグをpushします。既存の公開済みバージョンには上書きできません。

npm側で `gorira-tatsu/bad-pattern-list`、`release.yml`、環境 `npm-release` のTrusted Publisherを設定する必要があります。公開ジョブだけにOIDC権限を付けるため、長期間使えるnpmトークンをGitHub Secretsへ保存しません。詳しい初期設定と復旧手順は[英語のリリース手順](../RELEASING.md)を参照してください。

## 失敗したとき

結果の不一致は、出典と期待値を確認してから直します。単に通すために基準を書き換えません。ネットワーク障害は再実行できますが、公開ステップで失敗した場合は、先に `npm view bad-pattern-list@VERSION version` で公開済みかを確かめます。

[日本語トップ](index.md) · [英語のCI詳細](../CI.md)

## トランクベース開発と版の扱い

長期ブランチは main だけにします。小さな作業ブランチを作り、PR と必須チェックを通したら早めにマージし、ブランチを削除します。develop や常設の release ブランチは作りません。main への直接 push や公開タグの付け替えは行いません。

通常の機能追加・文書修正・内部整理では package の版を変更しません。公開が必要な変更がまとまった時に、理由・互換性・版番号を明記したリリース用 PR を作ります。その PR が main に入り、チェックが通ってから対応する vX.Y.Z タグを作成します。今回の運用整備では版を上げません。
