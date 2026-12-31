# Roadmap

This is what is planned for Modelith. Plans may be reordered based on feedback from test users.
If there is a feature or syntax you need, please tell us on [GitHub Issues](https://github.com/modelith/modelith/issues/new/choose). We do not build features ahead of time that no user has asked for.

A detailed plan for developers is in the modelith repository, in the [release plan](https://github.com/modelith/modelith/blob/dev/docs/development/release-plan.md) (in Japanese).

## Up to 0.1.0

| Version | Contents | Status |
| --- | --- | --- |
| 0.1.0-alpha.1 to alpha.10 | Editing text and diagrams in sync, opening folders, saved diagrams, projects and plugins, wider support for SysML v2 syntax, behavior diagrams | Released |
| 0.1.0-beta.1 | Continue where you left off at startup. Features are frozen here, with only bug fixes from then on | Released |
| 0.1.0-beta.2 | Tell the user, rather than stay silent, when saving, drafts or diagram calculation fail | Released |
| 0.1.0-beta.3 | Fix wording on screen (browser error messages in Japanese) and gaps in keyboard operation | Released |
| 0.1.0-beta.4 | Move the menus to the top left as in other apps, divided into File, Edit, View, Diagram, Plugins and Help | Released |
| 0.1.0-beta.5 | Bring diagram export together in the File menu, with draw.io files. Match menu wording to other tools (Create a new diagram, Export, Import) | Released |
| 0.1.0-beta.6 | Find and fix trace gaps while looking at the diagram (shows what is missing and how to fix it, and adds the relationship on the spot) | Released |
| 0.1.0-rc.1 | Release candidate for 0.1.0. Features and screen as in beta.6 | Released |
| 0.1.0-rc.2 | Second release candidate for 0.1.0. Layout files are not damaged when the same folder is also used with a newer version. Plugins can state which versions they work with | Released |
| 0.1.0-rc.3 | Third release candidate for 0.1.0. Fixes bugs when adding relationships, renaming and deleting in diagrams, and messages that did not match what happened | Released |
| 0.1.0-rc.4 | Fourth release candidate for 0.1.0. Fixes bugs that lost relationships or drafts, and bugs in diagram operations | Released |
| **0.1.0** | The first stable release. Features and screen as in rc.4 | Released |

Features were frozen at beta.1, and after bug fixes only, 0.1.0 was released on 2026-11-19.

## 0.2.0

0.2.0 was released on 2026-11-27. The features below were frozen at 0.2.0-beta.1, and only bug fixes followed. They are available in the [stable version](https://modelith.github.io/modelith/).

| Contents | Status |
| --- | --- |
| Creating diagrams: choose a name and kind under 「新しい図を作成…」 (Create a new diagram…), or start from an empty diagram. Diagrams you created are listed in the sidebar, where you can open, rename and delete them | Released in 0.2.0 (from 0.2.0-alpha.2) |
| More editing on screen: edit the text of requirements, attributes and their values, and Japanese names without writing text | Released in 0.2.0 (from 0.2.0-alpha.2) |
| Filling gaps in the four most used diagrams: requirements (objectives, verification lines, constraints), block definition (usages of actions, items and states; lines between features inside definitions), internal block (lines to ports on the frame; making ports on nested parts from the diagram), activity (parameters and the flows between them; swimlanes) | Released in 0.2.0 (from 0.2.0-alpha.2 and alpha.3) |
| Models across several files: the files in a folder are read as one model, with `import` and names from other files. Problems in all files are listed | Released in 0.2.0 (from 0.2.0-alpha.3) |
| Adjusting lines: add, move and remove bends, and move the ends of lines | Released in 0.2.0 (from 0.2.0-alpha.3) |
| Better export: PNG and JPEG; area, scale and background; copying as an image | Released in 0.2.0 (from 0.2.0-alpha.3) |
| Choosing the severity of messages: for each kind of trace gap or check result, choose error, warning, information or don't show. Rows of the problem list can be copied | Released in 0.2.0 (from 0.2.0-alpha.3) |
| Rethinking file handling (from feedback on 0.1.0-rc.1): diagram tabs per file, one click to preview a file, and naming the files changed by other apps | Released in 0.2.0 (from 0.2.0-alpha.3) |
| A menu for the file list: right-click to open, create files and folders, rename, delete and copy paths. Click again or press F2 to rename | Released in 0.2.0 (from 0.2.0-alpha.4) |
| A list of projects: list opened folders, switch between them, remove them from the list, close a folder, delete a whole folder | Released in 0.2.0 (from 0.2.0-alpha.4) |

## 0.3.0: working with AI

0.3.0 lets AI tools such as Claude Code and Codex read, check and edit the models on your computer, and export diagrams. Features were frozen at 0.3.0-beta.1, and 0.3.0-rc.2 added guidance for first-time users. Only bug fixes will follow until the final release. It is available in the [preview](https://modelith.github.io/modelith/preview/). → [Using Modelith with AI (MCP)](/en/next/guide/ai)

| Contents | Status |
| --- | --- |
| Reading and checking models from AI: get the files in a folder, the list of elements, details of an element, the list of diagrams and the problem list (`modelith mcp`) | Released in the preview (from 0.3.0-alpha.1) |
| Editing models from AI: add elements and relationships, rename, delete, rewrite descriptions. Two steps: see what will change, then write | Released in the preview (from 0.3.0-alpha.1) |
| Exporting diagrams from the command line and AI, as SVG, draw.io and PNG | Released in the preview (from 0.3.0-alpha.1; PNG from 0.3.0-beta.1) |
| Using the command from npm: `npx modelith-cli@next` | Released in the preview (from 0.3.0-alpha.3) |
| Reading the text AI tools write: elements with several types, enumeration values with values, filtered imports, and reporting malformed expressions | Released in the preview (from 0.3.0-alpha.2 and alpha.3) |
| Renaming across files, a collection of samples, and messages about files that other apps deleted or added | Released in the preview (from 0.3.0-beta.1) |
| Sending usage data (you can turn it off), and drafts of bug reports | Released in the preview (from 0.3.0-beta.1) → [Privacy](/en/privacy#usage-data) |
| A guide for first-time users, a way to start from an empty file, and the steps for using AI inside the app | Released in the preview (from 0.3.0-rc.2) |

## 0.4.0 and beyond

From 0.4.0, we will work toward building models together with AI and with other people. The server will be something anyone can run in their own environment.

| Version | What you will be able to do |
| --- | --- |
| 0.4.0 | See edits by AI appear right away on the open screen, know who (or which AI) changed what, and undo them with the app's undo. KerML syntax. The screen in English, too (this manual already is). Tables and matrices, and differences between models |
| 0.5.0 | Keep projects on a server you run, and open and save them from any computer. Calculating expressions and units, and completion while typing text |
| 0.6.0 | Invite others to a project, with changes reaching them right away (read-only sharing). Use case diagrams, and easier ways to add relationships in diagrams |
| 0.7.0 | Two or more people editing the same file at the same time. Constraint diagrams, and calculation with given values |
| 0.8.0 | Keep editing while offline, and merge when connected again |

The order and contents may change based on what users tell us. Plans for each kind of SysML v2 syntax are in the "Planned" column of [Supported syntax](/en/next/sysml/support).
