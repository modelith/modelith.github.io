# Release notes

What changed in each version of Modelith. The current stable version is 0.2.1, which fixes bugs in 0.2.0.
Prereleases of the next version, 0.3.0, are published as the [preview](/en/guide/what-is-modelith#preview-version) (now the release candidate 0.3.0-rc.2).
Downloads and tags are also on [GitHub Releases](https://github.com/modelith/modelith/releases).

::: info Notes in English
Release notes are written in English and Japanese from 0.3.0-rc.2 on. Notes for earlier versions are in Japanese only. This page summarizes them in English.
:::

## Latest stable version: 0.2.1

Fixes bugs in 0.2.0. Features and the screen are unchanged. It is available as the [stable version](https://modelith.github.io/modelith/).

- `::` inside a quoted name is read as part of the name
- Calculation expressions that start with `if` are read as expressions
- Flows to ports written in the definition of a part's type are no longer reported as missing
- Labels of lines that share a path no longer overlap

[Release notes for 0.2.1](/releases/v0.2.1) (in Japanese)

## 0.3.0-rc.2

The second release candidate for 0.3.0. It fixes the places where first-time users often got stuck. Try it as the [release candidate](https://modelith.github.io/modelith/rc/) or the [preview](https://modelith.github.io/modelith/preview/).

- The first time you open Modelith, it suggests three things to try on the sample
- The diagram of a new file offers buttons to place a part, place a requirement and see samples
- 「AI と使う」 (Use with AI) builds the command to register Modelith with your AI tool, ready to copy
- Diagram tabs are named in words, like 「内部ブロック図：Kettle」 (Internal block diagram: Kettle), and the overview is now called the minimap
- The Enter that confirms Japanese input no longer finishes a rename or a dialog half-way

[Release notes for 0.3.0-rc.2](/en/releases/v0.3.0-rc.2)

## 0.3.0-beta.1

The first beta of 0.3.0. Its features were frozen here, with only bug fixes until the final release. Together with 0.3.0-alpha.1 to alpha.3, it adds:

- Reading, checking and editing models from AI tools, and exporting diagrams from the command line (→ [Using Modelith with AI (MCP)](/en/next/guide/ai))
- Renaming an element also changes the places in the folder's other files that use it
- Five samples to choose from under 「サンプルを開く」 (Open a sample)
- Messages about files that other apps deleted or added
- Sending usage data (you can turn it off), and drafts of bug reports

[Release notes for 0.3.0-beta.1](/releases/v0.3.0-beta.1) (in Japanese)

## 0.2.0

The second stable release. Since 0.1.0, it adds:

- Creating a new diagram of the kind you choose, or starting from an empty one
- Editing the text of requirements, attributes and their values, and Japanese names on screen, without writing text
- Reading several files in a folder as one model, and listing the problems in all of them
- Exporting diagrams as PNG and JPEG, and copying them as images to paste into other apps
- Creating, renaming and deleting files and folders from the list

[Release notes for 0.2.0](/releases/v0.2.0) (in Japanese)

## 0.1.0

The first stable release of Modelith.

[Release notes for 0.1.0](/releases/v0.1.0) (in Japanese)

## All versions

| Version | Main contents |
| --- | --- |
| [0.3.0-rc.2](/en/releases/v0.3.0-rc.2) | Preview. The second release candidate for 0.3.0. Fixes the places where first-time users often got stuck, with a guide, a way to start from an empty file, and the AI setup steps in the app |
| [0.3.0-rc.1](/releases/v0.3.0-rc.1) (Japanese) | Preview. The first release candidate for 0.3.0. Fixes how the scale is read when AI exports a diagram as PNG |
| [0.3.0-beta.1](/releases/v0.3.0-beta.1) (Japanese) | Preview. Features of 0.3.0 frozen. Renaming across files, a collection of samples, messages about files other apps deleted or added, PNG export from the command line and AI, sending usage data, drafts of bug reports |
| [0.3.0-alpha.3](/releases/v0.3.0-alpha.3) (Japanese) | Preview. Reports malformed expressions, duplicate names in the same place and misspelled keywords. The command is available from npm (`npx modelith-cli@next`) |
| [0.3.0-alpha.2](/releases/v0.3.0-alpha.2) (Japanese) | Preview. Elements with several types, lists of enumeration values, filtered imports |
| [0.3.0-alpha.1](/releases/v0.3.0-alpha.1) (Japanese) | Preview. Reading and editing models from AI (`modelith mcp`), and exporting diagrams without opening the screen (`modelith export`) |
| [0.2.1](/releases/v0.2.1) (Japanese) | Fixes bugs in 0.2.0: `::` inside names, expressions starting with `if`, flows to ports of a type's definition, overlapping line labels |
| [0.2.0](/releases/v0.2.0) (Japanese) | The second stable release. Features and screen as in rc.2 |
| [0.2.0-rc.2](/releases/v0.2.0-rc.2) (Japanese) | The second release candidate for 0.2.0. Fixes deleting and renaming in diagrams, and display bugs |
| [0.2.0-rc.1](/releases/v0.2.0-rc.1) (Japanese) | The first release candidate for 0.2.0. Fixes editing from diagrams in folders with several files |
| [0.1.0](/releases/v0.1.0) (Japanese) | The first stable release. Features and screen as in rc.4 |
| [0.2.0-beta.5](/releases/v0.2.0-beta.5) (Japanese) | Preview. Fixes bugs found while trying beta.4 (reporting missing targets, deleting from relationships with several targets, renaming, drafts, undo in input fields and more) |
| [0.2.0-beta.4](/releases/v0.2.0-beta.4) (Japanese) | Preview. Fixes bugs found while trying beta.3 (diagram operations with unclosed brackets, renaming, deleting, paragraphs in descriptions, line shapes in draw.io and more), and messages that did not match what happened |
| [0.2.0-beta.3](/releases/v0.2.0-beta.3) (Japanese) | Preview. Layout files and drafts are not damaged when the same folder is used with different versions. `requires` in layout files with adjusted lines. Version ranges for plugins. `/modelith/rc/` |
| [0.2.0-beta.2](/releases/v0.2.0-beta.2) (Japanese) | Preview. Updates the build and test environment. Features and screen as in beta.1 |
| [0.2.0-beta.1](/releases/v0.2.0-beta.1) (Japanese) | Preview. Features of 0.2.0 frozen. The label and Help show beta |
| [0.2.0-alpha.4](/releases/v0.2.0-alpha.4) (Japanese) | Preview. A right-click menu for the file list, renaming and deleting files and folders, a list of projects (switch, close), deleting a whole folder |
| [0.2.0-alpha.3](/releases/v0.2.0-alpha.3) (Japanese) | Preview. Several files read as one model, problems in all files, adjusting line shapes, PNG and JPEG export and copying as an image, severity of messages, copying problems, diagram tabs per file, previewing files, messages about changes by other apps, swimlanes in activity diagrams |
| [0.2.0-alpha.2](/releases/v0.2.0-alpha.2) (Japanese) | Preview. Creating a new diagram of a chosen kind, Diagrams in the sidebar, editing descriptions and attributes, Japanese names, filling gaps in requirement, block definition, internal block and activity diagrams |
| [0.1.0-rc.4](/releases/v0.1.0-rc.4) (Japanese) | The fourth release candidate for 0.1.0. Fixes bugs that lost relationships or drafts, and bugs in diagram operations |
| [0.1.0-rc.3](/releases/v0.1.0-rc.3) (Japanese) | The third release candidate for 0.1.0. Fixes adding relationships, renaming and deleting in diagrams, and messages that did not match what happened |
| [0.1.0-rc.2](/releases/v0.1.0-rc.2) (Japanese) | The second release candidate for 0.1.0. Layout files are not damaged when the same folder is used with a newer version. Version ranges for plugins. `/modelith/rc/` |
| [0.1.0-rc.1](/releases/v0.1.0-rc.1) (Japanese) | The first release candidate for 0.1.0. Features and screen as in beta.6. The label and Help show rc |
| [0.1.0-beta.6](/releases/v0.1.0-beta.6) (Japanese) | Guides you through trace gaps in the diagram (what is missing, how to fix it, Add relationship). △ marks for gaps, and ‹ › to move between them. Relationships with requirements can be drawn from either end |
| [0.1.0-beta.5](/releases/v0.1.0-beta.5) (Japanese) | Diagram export brought together under Export… in the File menu, with draw.io files. Create a new diagram…, Diagrams you created. Line style in the View menu |
| [0.1.0-beta.4](/releases/v0.1.0-beta.4) (Japanese) | Menus moved to the top left and divided into File, Edit, View, Diagram, Plugins and Help. Keyboard operation of menus. ☰ on narrow screens |
| [0.1.0-beta.3](/releases/v0.1.0-beta.3) (Japanese) | Error messages in Japanese. Keyboard operation of dialogs, diagram tabs, the tree and menus. A message during startup. Where to report security issues |
| [0.1.0-beta.2](/releases/v0.1.0-beta.2) (Japanese) | Tells you when saving, drafts or diagram calculation fail. Checks for conflicts in layout files. Icons for undo and redo |
| [0.1.0-beta.1](/releases/v0.1.0-beta.1) (Japanese) | Continues where you left off. The setting to open a sample at startup. Features frozen |
| [0.1.0-alpha.10](/releases/v0.1.0-alpha.10) (Japanese) | Fixes syntax that was wrongly reported or displayed, and reads short flows, messages, interfaces, and references to existing elements |
| [0.1.0-alpha.9](/releases/v0.1.0-alpha.9) (Japanese) | Activity diagrams, state machine diagrams, events and their order in sequence diagrams, word help, the phone screen |
| [0.1.0-alpha.8](/releases/v0.1.0-alpha.8) (Japanese) | Draws specialization, dependency, multiplicity, connections, bindings, allocations and notes. Nesting in internal block diagrams. The screen shown when no file is open |
| [0.1.0-alpha.7](/releases/v0.1.0-alpha.7) (Japanese) | Reads more SysML v2 syntax and removes wrong displays. Publishes the status of support |
| [0.1.0-alpha.6](/releases/v0.1.0-alpha.6) (Japanese) | Plugins that add features to the screen (TypeScript), permission to run, adding to this browser |
| [0.1.0-alpha.5](/releases/v0.1.0-alpha.5) (Japanese) | Projects (modelith.json) and check-rule plugins |
| [0.1.0-alpha.4](/releases/v0.1.0-alpha.4) (Japanese) | Frames around packages in saved diagrams. Faster with large models |
| [0.1.0-alpha.2](/releases/v0.1.0-alpha.2) (Japanese) | Saving diagrams by name. Saving diagram layouts in a separate file |

Notes for 0.1.0-alpha.1 (the first release) and 0.1.0-alpha.3 (a new text parser) are not on this site. See [GitHub Releases](https://github.com/modelith/modelith/releases).

General notes, trademarks and the license are in [License and trademarks](/en/license).
