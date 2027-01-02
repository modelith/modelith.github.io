# What is Modelith?

Modelith is a **SysML v2 modeling editor** for systems engineers, students and researchers. It runs in your browser with nothing to install.
You can build the same model with diagrams only, with text only, or by moving between the two.

[Try it in your browser →](https://modelith.github.io/modelith/)  [Try the preview →](https://modelith.github.io/modelith/preview/)

![The Modelith screen: the model tree on the left, a block definition diagram of a robot vacuum in the center, and SysML v2 text on the right](/images/next/overview.jpg)

::: info The app is in Japanese for now
Modelith's menus, buttons and messages are in Japanese. An English version of the screen is planned for 0.4.0 ([roadmap](/en/roadmap)).
Until then, this manual shows each label as it appears on screen, followed by its meaning in English, like this: 「ファイル」 (File). Screenshots show the Japanese screen.
:::

## Three ways to work

| Way | How you build the model |
| --- | --- |
| **Diagrams only** | Place requirements and parts from the palette, name them, and draw lines to relate them. You do not need to know SysML v2 syntax → [Your first diagram](/en/next/guide/getting-started) |
| **Text only** | Write SysML v2 text, and the diagram, the tree and the problem list follow right away → [Writing in text only](/en/next/guide/text-and-diagram#writing-in-text-only) |
| **Both** | What you add in the diagram is written into the text, and what you fix in the text changes the diagram. Use whichever suits you → [Moving between diagram and text](/en/next/guide/text-and-diagram#moving-between-diagram-and-text) |

Whichever way you choose, the result is the same SysML v2 text file (`.sysml`). Every diagram operation is recorded as a change to the text. You can switch ways at any time, and people on the same team can each work their own way.
A few things have no tool in the diagram, such as constraint expressions and what triggers a transition. Write those in text. → [What the diagram has no tool for](/en/next/diagrams/editing#what-the-diagram-has-no-tool-for)

## What you can do

- **Diagrams for each purpose** — There are eight built-in diagrams (traceability, block definition, control loop, internal block, behavior, sequence, activity, and all) plus the state machine diagram. You can also save a named diagram with just the elements you want to see. → [Kinds of diagrams and how to open them](/en/next/diagrams/)
- **Notice gaps in your requirements** — Follow the links from stakeholder needs to architecture and verification. Modelith tells you where a derivation, a satisfying element or a verification is missing. → [Traceability and phases](/en/next/diagrams/traceability)
- **Read SysML v2 without knowing the syntax** — Hover over a word in the text (a keyword such as `part def` or `satisfy`, or the name of a kind of diagram) to see what it means. The words on screen are also chosen for people who do not know SysML v2 syntax.
- **Open your own folders** — Open a folder as you would in VS Code, then edit and save the files in it. → [Files and folders](/en/next/guide/files)
- **Check your team's rules** — Check-rule plugins tell you whether a model follows the rules of your team. → [Check rules and plugins](/en/next/guide/plugins)
- **Take diagrams elsewhere** — Export the diagram you are looking at as an image (SVG, PNG or JPEG) or a draw.io file. → [Exporting](/en/next/diagrams/editing#exporting)
- **Work with AI** — AI tools such as Claude Code and Codex can read the model in your folder, check it for problems, edit it, and receive diagrams as images. Edits happen in two steps: you see what will change before it is written. → [Using Modelith with AI (MCP)](/en/next/guide/ai)

## Requirements

There is nothing to install and no account to create. Open [https://modelith.github.io/modelith/](https://modelith.github.io/modelith/) in a desktop browser.
The first time, you see a sample model (an electric kettle) and a [guide for first-time users](/en/next/guide/screen#guide-for-first-time-users). After that, Modelith starts where you left off.

| Browser | What you can do |
| --- | --- |
| Chrome, Edge | Open a folder, and edit and save its files directly. You can turn the folder into a [project](/en/next/guide/files#projects) and share check rules with your team |
| Safari, Firefox | Load files, and save by downloading (folders cannot be opened) |
| Phones and other narrow screens | A view for reading and checking models. The text opens read-only. Press 「編集」 (Edit) to change it → [On a phone](/en/next/guide/screen#on-a-phone) |

::: tip
While it starts, Modelith shows 「読み込み中…」 (Loading…). If it is still not ready after 15 seconds, it suggests reloading the page.
Modelith cannot start in old browsers without WebAssembly. If you see 「Modelith を起動できませんでした」 (Modelith could not start), reload the page or use the latest version of Chrome, Edge, Firefox or Safari.
:::

## Your data

- **Your models are not sent anywhere.** They stay in your own files or inside this browser. There is no web analytics. Fonts and other assets are bundled, so the app does not contact external CDNs.
- The 0.3.0 previews (from 0.3.0-beta.1) send usage data (such as how many times a feature was used) and error information to the developers. The contents and names in your models are not sent, and you can turn this off. → [Privacy](/en/privacy#usage-data)
- **Files without a save location (new files and samples) exist only as drafts in this browser.** Clearing the browser's data deletes them. To keep one, save it with 「ファイル → 名前を付けて保存…」 (File → Save as…).
- **A model is a plain text file.** It is saved as SysML v2 text (`.sysml`), so you can track changes in Git and open it in other tools. The layout of diagrams (where elements sit) is saved in a separate file (`.layout.json`).
- When you add a plugin, Modelith shows the permissions it uses and asks whether to run it. Plugins that can communicate with the outside are clearly marked. → [Permission to run](/en/next/guide/plugins#permission-to-run)

## Status

This page belongs to the manual for the **0.3.0 preview**, which is still in development. Working with AI, new in 0.3.0, is described in [Using Modelith with AI (MCP)](/en/next/guide/ai). See the [release notes](/en/releases/) for what each prerelease added. How Modelith works and the file format may change without notice.
For the stable version (now 0.2.1), see the [stable manual](/en/guide/what-is-modelith).

- The preview is at [https://modelith.github.io/modelith/preview/](https://modelith.github.io/modelith/preview/). → [Preview version](#preview-version)
- 「ヘルプ」 (Help) in the menu bar at the top left shows the version you are running, its source code, licenses and test results.
- See the [release notes](/en/releases/) for changes in each version and the [roadmap](/en/roadmap) for what comes next.
- Tell us what you think, or which diagram you miss, on [GitHub Issues](https://github.com/modelith/modelith/issues/new/choose). You can also get there from 「ヘルプ → 不具合を報告（GitHub）」 (Help → Report a bug) and 「ヘルプ → 要望を送る（GitHub）」 (Help → Send a request). English is welcome.

Modelith is open source. The source code is on [GitHub](https://github.com/modelith/modelith) ([License and trademarks](/en/license)).

### Preview version

Versions with features still in development for the next release (alpha and beta) are published as the preview at [https://modelith.github.io/modelith/preview/](https://modelith.github.io/modelith/preview/).
[https://modelith.github.io/modelith/](https://modelith.github.io/modelith/) (stable) stays on the final release (now 0.2.1).

- The preview is replaced with each new prerelease. Check 「ヘルプ」 (Help) for the version you are running and the [release notes](/en/releases/) for what it added.
- The manual is also split into stable and preview. Switch between them at the top of the sidebar.
- Your last session, drafts, settings and plugin permissions are stored separately from the stable version, so the preview starts empty the first time. Both can open the same files on your computer.
- Being in development, the preview may have more bugs than the stable version. Please report what you notice on [GitHub Issues](https://github.com/modelith/modelith/issues/new/choose).

### Release candidates

Release candidates (rc) can be tried at [https://modelith.github.io/modelith/rc/](https://modelith.github.io/modelith/rc/). They are stored separately from both the preview and the stable version, so your last session, drafts, settings and plugin permissions do not carry over.
When there is no candidate to try, the page only points you to the stable version.
