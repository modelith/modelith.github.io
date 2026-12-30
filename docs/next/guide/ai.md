# AI と使う（MCP）

Claude Code や Codex などの AI に、手元のフォルダのモデルを読ませ、確かめさせ、書き換えさせ、図を画像で受け取れます。
AI とつなぐ口は、[MCP](https://modelcontextprotocol.io/)（AI のアプリが外の道具を使うための決まった形）のサーバとして動くコマンド `modelith mcp` です。

::: info 0.3.0 のプレビュー版の機能です
0.3.0-alpha.1 から使えます。安定版（0.2）のアプリにはありません。
:::

## できること

| 頼めること | AI がすること |
| --- | --- |
| モデルを読む | フォルダのモデルのファイル・要素の一覧・要素の中身（説明・型・関係）・図の一覧を取る |
| 確かめる | アプリの問題一覧と同じ内容（文法の誤り・見つからない名前・トレースの抜け・チェックルールの結果）を取る |
| 書き換える | 要素や関係を足す・名前を変える・消す・説明を書き換える。まず変わる所を見せ、頼まれてから書く（下の「書き換えの流れ」） |
| 図を書き出す | 図を SVG・PNG・draw.io で書き出す。PNG は AI が図を「見る」ためにも使う |

たとえば、次のように頼めます。

- 「このフォルダのモデルで、満たす部品の無い要求を挙げて」
- 「`Kettle` に部品 `heater` を足して、要求 `R1` を満たす関係を引いて」
- 「`Drone::overview` の図を PNG で見て、線が込み合っている所を教えて」

## 用意するもの

- [Node.js](https://nodejs.org/) 22 以上
- MCP に対応した AI のアプリ（Claude Code・Codex など）
- モデルを置いたフォルダ（`.sysml` のファイル）。書き換えを任せるなら、Git などで版を管理しているフォルダを勧めます

コマンドは npm から取ってくるので、Node.js のほかに入れておくものはありません（`npx modelith-cli@next`）。
プレビュー版の間は `@next` を付けてください（付けないと、中身の無い仮の版を指します）。

## AI のアプリに登録する

AI との連携は、Modelith の画面ではなく、AI のアプリの側から使います。はじめに 1 回だけ、ターミナルで下のコマンドを実行して登録します。

::: tip コマンドは画面で作れます
画面の上の「AI と使う」（または「ヘルプ → AI と使う…」）を押して、フォルダの場所を貼り付けると、下のコマンドができあがります。「コピー」を押して、ターミナルに貼り付けてください。
:::

`<フォルダ>` は、モデルを置いたフォルダの場所（絶対パス）に置き換えます（例：`/Users/you/models/kettle`）。

- Mac：Finder でフォルダを選び、option＋command＋C でコピーできます
- Windows：エクスプローラーでフォルダを右クリックし、「パスのコピー」でコピーできます

ブラウザの下書きにだけあるモデルは、AI から読めません。先に [ファイルとして保存](/next/guide/files) してください。

### Claude Code

```bash
claude mcp add --scope user modelith -- npx -y modelith-cli@next mcp <フォルダ>
```

フォルダの名前に空白があるときは、場所を `"` で囲みます。
`--scope user` を付けると、どのフォルダで Claude Code を開いても使えます。付けないと、登録したときのフォルダで開いたときにしか使えません。

登録したら、Claude Code を開き直します。Claude Code の中で `/mcp` と打つと、`modelith` がつながっているかを確かめられます。
チームで同じ設定を使うときは、`--scope user` の代わりに `--scope project` を付けると、プロジェクトの `.mcp.json` に書かれます。

### Codex

```bash
codex mcp add modelith -- npx -y modelith-cli@next mcp <フォルダ>
```

設定ファイル（`~/.codex/config.toml`）に直接書くときは、次のとおりです。

```toml
[mcp_servers.modelith]
command = "npx"
args = ["-y", "modelith-cli@next", "mcp", "<フォルダ>"]
```

ほかの AI のアプリでも、標準入出力で動く MCP のサーバとして、同じコマンドを登録すれば使えます。

## 書き換えの流れ

書き換えは 2 段階です。AI が勝手にファイルを書き換えないようにするためです。

1. AI が、書き換えの案を出します。このときは何も書きません。ファイルごとに変わる所と、書いたあとの問題一覧が返ります。
2. 案を見て良ければ、AI に「書いて」と頼みます。AI のアプリが、書いてよいかを確かめてくることがあります。
3. 案を出したあとにファイルが変わっていたら（アプリで編集したなど）、上書きせずに断ります。もう一度、案から出し直してもらいます。

名前を変えると、フォルダのほかのファイルでその要素を使っている箇所もまとめて変わります。

### 1 回で書かせる

続けて多くの書き換えを任せたいときは、サーバに `--write-directly` を付けて登録します。案を挟まずに 1 回で書く道具が増えます。

```bash
claude mcp add --scope user modelith -- npx -y modelith-cli@next mcp <フォルダ> --write-directly
```

この設定は、サーバを登録する人だけが選べます。フォルダの中のファイルからは選べません。

## 読む・書く範囲

- 読むのは、登録したフォルダの中だけです。書くのは、その中に既にあるモデルのファイル（`.sysml`・`.kerml`）だけです。新しいファイル・設定（`modelith.json`）・プラグインには書きません。
- アプリで保存した図の配置（`.layout.json`）があれば、書き出す図はその位置で描きます。
- Modelith は、モデルをどこにも送りません。モデルを読むのは、つないだ AI のアプリです。AI のアプリがモデルをどう扱うかは、そのアプリの決まりに従います。

## コマンドで図を書き出す

AI を使わずに、コマンドだけで図を書き出すこともできます。

```bash
npx modelith-cli@next export <フォルダ> --format svg --diagram Shop::overview > overview.svg
npx modelith-cli@next export <フォルダ> --format png --diagram Shop::overview --scale 2 --out overview.png
npx modelith-cli@next export <フォルダ> --format drawio --file shop.sysml --view structure --out shop.drawio
```

| 指定 | 意味 |
| --- | --- |
| `--format` | `svg`・`png`・`drawio` |
| `--diagram` | [作成した図](/next/diagrams/create-diagram) の名前（パッケージの名前から書く） |
| `--subject` | 図を作っていない要素の名前。ブロックは内部ブロック図、状態の定義は状態遷移図、アクションの定義はアクティビティ図、シナリオはシーケンス図になります |
| `--file`・`--view` | ファイルの自動の図。`--view` は `all`・`structure`（ブロック定義図）・`trace`（トレーサビリティ）・`control`（制御ループ）・`behavior`（振る舞い） |
| `--scale` | PNG の倍率（`1`・`2`・`3`） |

PNG は画面と同じ見た目で、文字は同梱の日本語のフォントで描きます。背景は白です。

道具ごとの細かい決まりは、modelith リポジトリの [MCP のサーバ](https://github.com/modelith/modelith/blob/dev/docs/reference/mcp.md) にあります。
