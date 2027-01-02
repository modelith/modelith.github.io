# modelith.github.io — エージェント向け作業ガイド

[Modelith](https://github.com/modelith/modelith) の利用者向けマニュアル（日本語・英語、VitePress）。<https://modelith.github.io/> に公開する。ライセンスは MIT。

## 書き方

- 読み手は SysML v2 の書き方を知らない人。本体の [画面の言葉の手引き](https://github.com/modelith/modelith/blob/dev/docs/development/ui-writing.md) に従う（図の言葉を先に、SysML v2 の用語は補足に。図の種類は広く知られた名前で呼ぶ）。
- 画面の名前（メニュー・ボタン・トースト）は、アプリの表示どおりに書く（本体の `web/index.html`・`web/src/app/*.ts` で確かめる）。無い画面や操作を書かない。テキストでしかできないことは、テキストの例を示す。
- 書くのは、公開中のバージョンでアプリが実際にできることだけ。予定は [ロードマップ](docs/roadmap.md) に書く。
- マニュアルは版ごとにフォルダを分け、パスで切り替える（よくあるドキュメントサイトと同じ形）。
  - `docs/guide`・`docs/diagrams`・`docs/sysml`（パス `/`）は安定版（アプリの `/modelith/`）。安定版でできることだけを書く。
  - `docs/next/` の下の同じ 3 つ（パス `/next/`）はプレビュー版（アプリの `/modelith/preview/`）。最新のプレリリースでできることを書く。
  - スクリーンショットも版ごとに持つ（安定版は `docs/public/images/`、プレビュー版は `docs/public/images/next/`）。プレビュー版のページは `/images/next/…` を使う。
  - リリースノート・ロードマップ・ライセンス・例のモデルは版に関係なく 1 つだけ。
  - 両方の版に当てはまる直し（誤字など）は、両方のフォルダを直す。
  - 次の正式版を出したら、`node scripts/copy-version.mjs . <今の安定版の版>`（例：`0.1`）で今の安定版を残し、`node scripts/copy-version.mjs next .` でプレビュー版を安定版に上げる。設定（`docs/.vitepress/config.mts` の `STABLE`・`NEXT`・サイドバー・版の選択）も合わせる。
- 日本語版は `docs/`（パス `/`）、英語版は `docs/en/`（パス `/en/`）。同じフォルダの形で持ち、**ページを直すときは両方の言語を同じ PR で直す**。片方だけだと CI の `npm run translations:check` が失敗する。
  - 両方を直したら、日本語と英語を並べて読み、意味・数・画面の名前・抜けを確かめてから `npm run translations:record` で記録する。読まずに記録しない。片方だけでよい直し（誤字など）は、ページの名前を付けて記録する。
  - アプリの画面はまだ日本語だけなので、英語版でも画面の名前は表示どおりの日本語で書き、英語の意味を添える（例：「ファイル」(File)）。スクリーンショットは日本語版と同じものを使う。
  - 英語版の中のリンクは `/en/…` で書く。例のモデルは `docs/public/examples/en/`。トップページの文章は `docs/.vitepress/theme/home-text.ts`。
  - `copy-version.mjs` は両方の言語のページを写す。以前の版の英語版を残したら、サイドバー（`/en/<版>/`）も足す。
  - `import-release-notes.mjs` は、ノートの英語の部分を英語版に、日本語の部分を日本語版に写す。英語の部分がある版は `RELEASES_EN` にも足す。
- 開発者向けの資料（ADR・要求仕様・対応表・貢献の手順）は写さず、modelith の GitHub へリンクする。
- 例のモデルは自分で作る（`docs/public/examples/`）。

## 非公開の資料

- 本体の `reference/mock/`（モックの HTML とその中のサンプルモデル）は非公開。中身を写さない。スクリーンショットにも使わない。
- スクリーンショットは `scripts/screenshots.mjs` で、`docs/public/examples/` の例のモデルだけを読み込んで撮る。撮る版のタグでアプリをビルドし、プレビュー版は `CHANNEL=next` で撮る。

## 完了の定義

1. `npm run docs:build` が通る（リンク切れがあると失敗する。`ignoreDeadLinks` は使わない）
2. `npm test` と `npm run translations:check` が通る
3. トピックブランチ（`docs/…`・`ci/…`・`chore/…` など）でコミットし、`main` へのプルリクエストにする。`main` へ直接 push しない
4. コミットとプルリクエストのタイトルは Conventional Commits（例：`docs(manual): add the state machine page`）

## コマンド

| 目的 | コマンド |
| --- | --- |
| ビルド（完了前に必須） | `npm run docs:build` |
| 日本語版と英語版の更新漏れを確かめる（完了前に必須） | `npm run translations:check`（直して読み比べたら `npm run translations:record`） |
| 手元で見る | `npm run docs:dev` |
| スクリーンショットを撮り直す | `npm run screenshots`（手順は README） |
| リリースノートを写す | `node scripts/import-release-notes.mjs ../modelith/docs/releases` |
| 版のページを写す | `node scripts/copy-version.mjs <写す元> <写す先>`（安定版は `.`、プレビュー版は `next`） |
