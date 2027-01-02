# modelith.github.io

[Modelith](https://github.com/modelith/modelith) の利用者向けマニュアル（日本語・英語）のソースです。
[VitePress](https://vitepress.dev/) で作り、<https://modelith.github.io/> に公開します。

- Modelith のアプリ本体は <https://modelith.github.io/modelith/>（[modelith/modelith](https://github.com/modelith/modelith) からビルド。AGPL-3.0）です。このリポジトリには含みません。
- このリポジトリの文章・画像・例のモデルは [MIT ライセンス](LICENSE) です。

## 構成

```
docs/
  index.md                  ホーム
  guide/                    ガイド（Modelith とは・はじめての図・テキストで書く・行き来する・画面の見方・ファイル・プラグイン・よくある質問）
  diagrams/                 図の種類ごとのページ
  sysml/                    SysML v2 の書き方入門・対応している書き方
  next/                     プレビュー版のマニュアル（guide・diagrams・sysml を同じ形で持つ。パス /next/）
  releases/                 リリースノート（modelith の docs/releases から写す）
  en/                       英語版（パス /en/）。上と同じ形で、index・guide・diagrams・sysml・next・releases などを持つ
  roadmap.md・license.md
  public/images/            安定版のスクリーンショット（scripts/screenshots.mjs で撮る）
  public/images/next/       プレビュー版のスクリーンショット
  public/examples/          マニュアルの例のモデル（ダウンロードできる。英語版のものは en/）
  .vitepress/config.mts     サイトの設定（言語ごとのナビゲーション・サイドバー・検索）
  .vitepress/theme/         トップページ（文章は home-text.ts）・版の切り替え・言語の切り替え（langs.ts）
scripts/
  screenshots.mjs           スクリーンショットを撮り直す
  import-release-notes.mjs  リリースノートを写す
  check-translations.mjs    日本語版と英語版の更新漏れを見つける（記録は translations.json）
  copy-version.mjs          版のページ（guide・diagrams・sysml）を、日本語版・英語版とも別の版のフォルダへ写す
```

## マニュアルの言語

日本語版は `/`、英語版は `/en/` です。上のメニューの言語の切り替えで、同じページのもう一方の言語へ移ります。

- 英語版は、安定版・プレビュー版の両方にあります。以前の版（0.1）のマニュアルと、0.3.0-rc.1 までのリリースノートは日本語だけです。
  英語の無いページからは、英語の安定版の同じページか、リリースノートの一覧へ移ります（`docs/.vitepress/theme/langs.ts`）。
- アプリの画面はまだ日本語だけなので、英語版でも日本語の画面のスクリーンショットを使い、画面の名前は「ファイル」(File) のように、表示どおりの日本語に英語の意味を添えます。

### 更新漏れの検査

片方の言語だけを直すと、プルリクエストの `check` が失敗します。手元では次のコマンドで確かめます。

```bash
npm run translations:check                       # 更新漏れと、見出し・リンク・画像・版の番号などの違いを出す
npm run translations:record                      # 両方の言語を直して読み比べたあとに、記録を新しくする
npm run translations:record -- guide/files.md    # 片方だけの直し（誤字など）で、もう一方に直しが要らないとき
```

記録（`scripts/translations.json`）は、訳をそろえた時点の両方のページのハッシュです。ページと一緒にコミットします。
意味が合っているかは機械では分からないので、記録する前に、日本語と英語を並べて読んで確かめます。
`copy-version.mjs` で版を写すと、記録も写ります。リリースノートを写したあとは、一覧も直してから記録します。

## マニュアルの版

アプリに安定版（`/modelith/`）とプレビュー版（`/modelith/preview/`）があるのに合わせて、マニュアルも版ごとにフォルダを分け、パスで切り替えます。
上のメニューの「マニュアルの版」で選べ、プレビュー版のページには、そのことと安定版の同じページへのリンクを示す帯が出ます。

| パス | フォルダ | 内容 |
| --- | --- | --- |
| `/guide/` など | `docs/guide`・`docs/diagrams`・`docs/sysml` | 安定版（いまは 0.2） |
| `/next/guide/` など | `docs/next/` の下の同じ 3 つ | プレビュー版（いまは開発中の 0.3） |
| `/0.1/guide/` など | `docs/0.1/` の下の同じ 3 つ | 以前の版（0.1）。ページの上に、安定版へ案内する帯が出る |

スクリーンショットも版ごとに持ちます（安定版は `docs/public/images/`、プレビュー版は `docs/public/images/next/`）。

次の正式版を出したら、今の安定版を版の名前のフォルダに残し、プレビュー版を安定版に上げます。
ページと一緒に画像も写り、ページの中の画像のパスも写す先の版のものに書き換わります。

```bash
node scripts/copy-version.mjs . 0.2     # 今の安定版を /0.2/ と /en/0.2/ に残す
node scripts/copy-version.mjs next .    # プレビュー版を安定版に上げる（英語版も）
```

そのあと `docs/.vitepress/config.mts` の `STABLE`・`NEXT`、サイドバー、「マニュアルの版」の項目を合わせます。

## 手元で動かす

Node.js 26 が必要です。

```bash
npm ci
npm run docs:dev       # http://localhost:5173/ で開く（編集するとすぐ反映）
npm run docs:build     # docs/.vitepress/dist にビルド。リンク切れがあると失敗する
npm run docs:preview   # ビルドしたサイトを確かめる
```

依存は `npm ci` で入れます。インストール時のスクリプトは `.npmrc` で止めてあり、公開から 7 日たっていない版は入れません（急ぎのセキュリティ修正は除く）。
決まりの全体は Modelith の [依存の追加・更新](https://github.com/modelith/modelith/blob/dev/CONTRIBUTING.md#依存の追加更新) に従います。

## スクリーンショットを撮り直す

画面のスクリーンショットは、手元で動かした Modelith に、`docs/public/examples/` の例のモデルを読み込ませて撮ります。
アプリのサンプルや非公開の資料は使いません。

1. [modelith](https://github.com/modelith/modelith) を、このリポジトリの隣（`../modelith`）に clone し、撮る版のタグに切り替えて、アプリをビルドしてプレビューを起動します。
   安定版のマニュアルなら安定版のタグ、プレビュー版のマニュアルなら最新のプレリリースのタグです。

   ```bash
   cd ../modelith
   git checkout v0.2.0-alpha.4   # 撮る版のタグ
   npm ci --prefix web
   scripts/build-wasm.sh
   npm run build --prefix web
   (cd web && npx vite preview --port 4190 --strictPort)
   ```

2. 別の端末で、このリポジトリから撮ります。Playwright と Chromium は modelith の `web` のものを借ります（`npx playwright install chromium` で入れておきます）。

   ```bash
   npm run screenshots
   # 一部だけ撮り直す：PARTS=desktop,phone npm run screenshots
   # 画像の名前で絞る：ONLY=diagram- npm run screenshots
   # プレビュー版のマニュアルの画像を撮る：CHANNEL=next npm run screenshots
   ```

   安定版の画像は `docs/public/images/` に、`CHANNEL=next` のときは `docs/public/images/next/` に置かれます。

   環境変数 `MODELITH_URL`（既定 `http://localhost:4190/`）・`MODELITH_WEB`（既定 `../modelith/web`）で、アプリの URL と modelith の場所を変えられます。

3. 撮り終えたら、プレビューを止めます。

## リリースノートを更新する

Modelith の新しいバージョンが出たら、リリースノートを写し、一覧を更新します。

```bash
node scripts/import-release-notes.mjs ../modelith/docs/releases
```

英語の部分があるノート（0.3.0-rc.2 から）は、英語の部分を `docs/en/releases/` に、日本語の部分を `docs/releases/` に写します。
写したあと、`docs/.vitepress/config.mts` の `RELEASES`・`RELEASES_EN` と、`docs/releases/index.md`・`docs/en/releases/index.md` の一覧・最新の要約を更新します。
画面が変わったバージョンでは、マニュアルの本文とスクリーンショットも見直します。

## 公開

`main` に入ると、GitHub Actions（`.github/workflows/deploy.yml`）がビルドして GitHub Pages に公開します。
プルリクエストでは `.github/workflows/check.yml` がビルドとリンク切れを確かめます。

公開するには、リポジトリの **Settings → Pages → Build and deployment** の **Source** を **「GitHub Actions」** にしておく必要があります（最初に一度だけ）。

## 書き方

文章の決まりは [CLAUDE.md](CLAUDE.md) と、Modelith の [画面の言葉の手引き](https://github.com/modelith/modelith/blob/dev/docs/development/ui-writing.md) に従います。
