# Using Modelith with AI (MCP)

AI tools such as Claude Code and Codex can read the models in a folder on your computer, check them, edit them, and receive diagrams as images.
They connect through the command `modelith mcp`, which runs as an [MCP](https://modelcontextprotocol.io/) server (MCP is a standard way for AI apps to use outside tools).

::: info This is a feature of the 0.3.0 preview
It is available from 0.3.0-alpha.1. The stable version (0.2) does not have it.
:::

## What you can do

| You can ask to | What the AI does |
| --- | --- |
| Read a model | Gets the model files in the folder, the list of elements, the details of an element (description, type, relationships) and the list of diagrams |
| Check it | Gets the same problems the app lists (syntax errors, names that cannot be found, trace gaps, results of check rules) |
| Edit it | Adds elements and relationships, renames, deletes, and rewrites descriptions. It first shows what will change, and writes only when you ask (see [How edits work](#how-edits-work)) |
| Export diagrams | Exports diagrams as SVG, PNG or draw.io files. The AI also uses PNG to "look at" a diagram |

For example, you can ask:

- "List the requirements in this folder's model that no part satisfies"
- "Add a part `heater` to `Kettle` and make it satisfy requirement `R1`"
- "Look at the diagram `Drone::overview` as a PNG and tell me where the lines are crowded"

## What you need

- [Node.js](https://nodejs.org/) 22 or later
- An AI app that supports MCP (Claude Code, Codex and so on)
- A folder with your models (`.sysml` files). If you let the AI edit, we recommend a folder under version control such as Git

The command is fetched from npm, so there is nothing else to install (`npx modelith-cli@next`).
During the preview, include `@next`. Without it, you get a placeholder version with nothing in it.

## Register Modelith with your AI app

You use Modelith with AI from the AI app, not from the Modelith screen. Register it once by running one of the commands below in a terminal.

::: tip The app can build the command for you
Press 「AI と使う」 (Use with AI) at the top of the screen (or 「ヘルプ → AI と使う…」) and paste the path of your folder. It builds the command below. Press 「コピー」 (Copy) and paste it into your terminal.
:::

Replace `<folder>` with the absolute path of the folder that holds your models (for example `/Users/you/models/kettle`).

- Mac: select the folder in Finder and press Option+Command+C to copy its path
- Windows: right-click the folder in File Explorer and choose "Copy as path"

The AI cannot read models that exist only as drafts in the browser. [Save them as files](/en/next/guide/files) first.

### Claude Code

```bash
claude mcp add --scope user modelith -- npx -y modelith-cli@next mcp <folder>
```

If the path contains spaces, put it in `"` quotes.
With `--scope user`, it works whichever folder you open Claude Code in. Without it, it works only in the folder where you registered it.

After registering, restart Claude Code. Type `/mcp` in Claude Code to check that `modelith` is connected.
To share the setting with your team, use `--scope project` instead of `--scope user`. It is then written to the project's `.mcp.json`.

### Codex

```bash
codex mcp add modelith -- npx -y modelith-cli@next mcp <folder>
```

To write it directly in the settings file (`~/.codex/config.toml`):

```toml
[mcp_servers.modelith]
command = "npx"
args = ["-y", "modelith-cli@next", "mcp", "<folder>"]
```

Other AI apps work too. Register the same command as an MCP server that uses standard input and output.

## How edits work

Edits happen in two steps, so that the AI does not change your files on its own.

1. The AI proposes an edit. Nothing is written yet. You get what will change in each file, and the list of problems there would be afterwards.
2. If it looks right, ask the AI to write it. Your AI app may ask you to confirm.
3. If a file changed after the proposal (for example, you edited it in the app), Modelith refuses instead of overwriting. Ask for a new proposal.

Renaming an element also changes the places in the folder's other files that use it.

### Writing in one step

If you want the AI to make many edits in a row, register the server with `--write-directly`. This adds a tool that writes in one step, without a proposal.

```bash
claude mcp add --scope user modelith -- npx -y modelith-cli@next mcp <folder> --write-directly
```

Only the person who registers the server can choose this. Files in the folder cannot turn it on.

## What is read and written

- Only the folder you registered is read. Only model files that already exist in it (`.sysml`, `.kerml`) are written. New files, settings (`modelith.json`) and plugins are not written.
- If the app has saved a diagram layout (`.layout.json`), exported diagrams use those positions.
- Modelith does not send your model anywhere. The AI app you connect is what reads it. How that app handles your model is up to the app's own terms.

## Export diagrams from the command line

You can also export diagrams with a command, without any AI.

```bash
npx modelith-cli@next export <folder> --format svg --diagram Shop::overview > overview.svg
npx modelith-cli@next export <folder> --format png --diagram Shop::overview --scale 2 --out overview.png
npx modelith-cli@next export <folder> --format drawio --file shop.sysml --view structure --out shop.drawio
```

| Option | Meaning |
| --- | --- |
| `--format` | `svg`, `png` or `drawio` |
| `--diagram` | The name of a [diagram you created](/en/next/diagrams/create-diagram), starting from the package name |
| `--subject` | The name of an element that has no diagram of its own. A block becomes an internal block diagram, a state definition a state machine diagram, an action definition an activity diagram, and a scenario a sequence diagram |
| `--file`, `--view` | A built-in diagram of a file. `--view` is `all`, `structure` (block definition), `trace` (traceability), `control` (control loop) or `behavior` |
| `--scale` | The scale of a PNG (`1`, `2` or `3`) |

PNG files look the same as on screen, use the bundled Japanese font, and have a white background.

Details of each tool are in the modelith repository, in [The MCP server](https://github.com/modelith/modelith/blob/dev/docs/reference/mcp.md) (in Japanese).
