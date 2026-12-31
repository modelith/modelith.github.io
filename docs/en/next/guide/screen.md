# Finding your way around the screen

The Modelith screen has three parts, from left to right: the **sidebar** (explorer, model and diagrams), the **diagram** and the **text**.
Wherever you work, you change the same model (the text), and the other parts follow right away.

::: info The app is in Japanese for now
Labels are shown as they appear on screen, followed by their meaning in English. The [menu bar](#menu-bar) section lists every menu item.
:::

![The parts of the screen, numbered](/images/next/screen-map.jpg)

| No. | Part | What it shows |
| --- | --- | --- |
| 1 | Sync status | Whether text and diagram are in sync |
| 2 | Menu bar | The File, Edit, View, Diagram, Plugins and Help menus |
| 3 | Sidebar | 「エクスプローラー」 (Explorer: files), 「モデル」 (Model: a tree) and 「図」 (Diagrams: the ones you created) |
| 4 | Diagram tabs | Open diagrams. Open another with 「＋」 |
| 5 | Palette | Tools to place elements in the diagram |
| 6 | Sub bar | The diagram's subject, phase filter, trace gaps, new diagram, line style and arrange |
| 7 | Diagram | Elements and relationships |
| 8 | Inspector | Information and operations for the selected element |
| 9 | Minimap | The whole diagram and the area you are looking at |
| 10 | Text | SysML v2 text (the master copy of the model) |
| 11 | Problem list | Errors, warnings, trace gaps and so on |

## Header

The strip at the top of the screen. From the left: the logo, the menu bar, and the undo and redo buttons. On the right: the 「AI と使う」 (Use with AI) button, the sync status and the rc label.

- **Menu bar** — See [Menu bar](#menu-bar) below.
- **Undo and redo** (the curved arrow buttons) — Undo (Ctrl+Z) and redo (Ctrl+Shift+Z). Each file has its own history.
- 「AI と使う」 (**Use with AI**) — Opens the steps for letting AI tools such as Claude Code and Codex read and edit your models (on narrow screens, use 「ヘルプ → AI と使う…」). → [Using Modelith with AI (MCP)](/en/next/guide/ai)
- **Sync status** — 「同期済み」 (in sync), 「編集中…」 (editing…) while you type, or 「同期済み（問題 N 件）」 (in sync, N problems).
- **rc** — Shows that this is a release candidate. If you notice anything odd or find a bug, please tell us on [GitHub Issues](https://github.com/modelith/modelith/issues/new/choose).

## Menu bar

The row of menus at the top left, next to the logo. Press a heading to open its menu, and press an item to run it and close the menu.

| Menu | Items |
| --- | --- |
| 「ファイル」 (File) | 「新しいファイル」 New file · 「ファイルを開く…」 Open file… · 「フォルダを開く…」 Open folder… · 「最近開いたフォルダ」 Recent folders · 「フォルダを閉じる」 Close folder · 「保存」 Save · 「名前を付けて保存…」 Save as… · 「自動保存」 Auto save · 「エクスポート…」 Export… · 「サンプルを開く」 Open a sample · 「起動時にサンプルを開く」 Open a sample at startup → [Files and folders](/en/next/guide/files), [Exporting](/en/next/diagrams/editing#exporting) |
| 「編集」 (Edit) | 「元に戻す」 Undo · 「やり直す」 Redo · 「すべて選択」 Select all (every element in the diagram) |
| 「表示」 (View) | 「ツリー」 Tree and 「テキスト」 Text (show or hide the sidebar and the text) · 「拡大」 Zoom in · 「縮小」 Zoom out · 「全体を表示」 Fit to screen · 「ミニマップ」 Minimap · 「線の形」 Line style (「直角」 right-angled, 「曲線」 curved) · 「知らせの重さ…」 Severity of messages… → [Severity of messages](#severity-of-messages) |
| 「図」 (Diagram) | 「新しい図を作成…」 Create a new diagram… · 「整列」 Arrange → [Creating a new diagram](/en/next/diagrams/create-diagram), [Working in diagrams, and exporting](/en/next/diagrams/editing) |
| 「プラグイン」 (Plugins) | 「プラグインの一覧…」 Plugin list…, and the commands, imports and exports added by running plugins → [Check rules and plugins](/en/next/guide/plugins) |
| 「ヘルプ」 (Help) | 「使い方（マニュアル）」 Manual · 「操作の案内」 Guided tour · 「AI と使う…」 Use with AI… · 「不具合を報告（GitHub）」 Report a bug · 「要望を送る（GitHub）」 Send a request · 「このバージョンのテスト結果」 Test results for this version · 「利用状況の送信…」 Sending usage data… · 「ソースコード」 Source code · 「ライセンス」 License · 「同梱ソフトウェアのライセンス」 Licenses of bundled software. It also shows the version, copyright and trademarks |

- While one menu is open, moving the mouse to the next heading switches to that menu.
- With the keyboard, while a menu is open, **←** and **→** move to the neighboring menu (wrapping around at the ends), and **↑** and **↓** move between items. **Esc** closes the menu.
- 「ツリー」 and 「テキスト」 in the View menu hide the sidebar or the text to give the diagram more room. Press again to bring them back.
- 「使い方（マニュアル）」 (Manual) in Help opens the manual for the version you are running. 「操作の案内」 (Guided tour) shows the [guide for first-time users](#guide-for-first-time-users) again.
- On narrow screens, the menus are gathered into 「☰」 at the top left → [On a phone](#on-a-phone)

<div class="figs">
<img src="/images/next/menubar.jpg" alt="The menu bar with the View menu open. Line style is near the bottom">
<img src="/images/next/file-menu.jpg" alt="The File menu, which includes Export…">
</div>

## Guide for first-time users

The first time you open Modelith, a card titled 「はじめての方へ」 (For first-time users) appears at the bottom of the sidebar (above the diagram on narrow screens). It suggests three things to try on the sample model, in order.

1. Press a box in the diagram — the matching place in the text is highlighted, and details appear below.
2. Change its name with 「名前を変更」 (Rename) — the diagram and the text change together.
3. Press 「トレースの抜け」 (Trace gaps) — find gaps in the design, such as a requirement with no verification.

Steps you have tried are checked off. You can keep working with the card open, and close it with 「×」. To see it again, choose 「ヘルプ → 操作の案内」 (Help → Guided tour), which opens the sample and starts from the first step.

<img class="phone" src="/images/next/first-guide.jpg" alt="The card for first-time users, listing three things to try">

## Sidebar

The pane on the left. Switch between 「エクスプローラー」 (Explorer), 「モデル」 (Model) and 「図」 (Diagrams) at the top. Drag the divider to change its width.

### Explorer

Lists the open files and the files in the open folder.

- 「開いているファイル」 (**Open files**) — Press one to switch to it. 「＋」 creates a new file and 「×」 closes one.
  - `●` means unsaved changes, `⚠` means the file changed in another app after you opened it, and 「配置は未保存」 means there is no place to save the diagram layout.
- **Folder** — A tree of the `.sysml` and `.kerml` files in the folder you opened. 「＋」 creates a file in the folder, and 「↻」 refreshes the list. For 「プロジェクトにする」 (Make this a project), see [Projects](/en/next/guide/files#projects).
  - Names of files with errors are red and those with only warnings are yellow, with the number of problems.
  - Right-click a file or folder to rename it, delete it, copy its path and so on. → [The right-click menu](/en/next/guide/files#the-right-click-menu)

![The explorer with a folder open](/images/next/explorer-folder.jpg)

### Model (tree)

Shows the elements of the open file's model as a nested tree. Type in the field at the top to filter by name.

- Press a row to select that element in the diagram and the text.
- Hover over a row and press 「開く」 (Open) to open the diagram that suits the element (double-click and Enter also work). For example, a part definition with parts opens in an internal block diagram, an action definition in an activity diagram, and a state definition in a state machine diagram.
- With the keyboard, press Tab to enter the tree and use the up and down arrow keys to move between rows. Space selects the element, and Enter opens the diagram.
- Right-click for 「テキストで見る」 (Show in text), 「この図で選択」 (Select in this diagram), 「〜で開く」 (Open in …), 「名前を変更」 (Rename), 「削除」 (Delete) and more.
- While viewing a diagram you created, you can put elements into it with 「追加」 (Add) or by dragging. → [Creating a new diagram](/en/next/diagrams/create-diagram)

![The Open button on a row of the tree](/images/next/tree-open-button.jpg)

### Diagrams (the ones you created)

Lists the diagrams you created, with the name and kind of each.

- Press a row to open the diagram.
- Rename or delete a diagram with the 「名前」 (Name) and 「削除」 (Delete) buttons on its row, the right-click menu, or the F2 and Delete keys. Deleting a diagram leaves its elements in the model.
- 「＋ 新しい図を作成…」 (Create a new diagram…) at the top creates one, with a name and a kind you choose.

→ [Creating a new diagram](/en/next/diagrams/create-diagram#diagrams-in-the-sidebar)

## Diagram

The pane in the center.

### Tabs and the ＋ menu

Switch between open diagrams with the tabs. Close one with 「×」 (when there are two or more). The open tabs and the position of the view are remembered in this browser.
Each file has its own tabs. When you switch files, you return to the tab you last had open for that file. A file you open for the first time starts with the 「すべて」 (All) diagram.
If the file has no elements yet, the diagram shows 「部品を置く」 (Place a part), 「要求を置く」 (Place a requirement) and 「サンプルを見る」 (See samples). The text pane shows a short example in a faint color (it is not part of the file).
A tab's name gives the kind of diagram and its subject (for example 「内部ブロック図：Vacuum」, the internal block diagram of Vacuum). → [Tabs](/en/next/diagrams/#tabs)
If the diagram you are viewing has none of the file's elements, a message says so and offers a button that opens the 「すべて」 (All) diagram.
With the keyboard, press Tab to reach the diagram tabs, the left and right arrow keys for the neighboring diagram, and Home and End for the first and last.
Press 「＋」 to the right of the tabs for a list of diagrams in two groups: 「自動で描く図」 (Drawn automatically, the built-in diagrams) and 「作成した図」 (Diagrams you created). Hover over an item to see the name of the matching standard SysML v2 view.

![The ＋ menu, with the eight built-in diagrams and the diagrams you created](/images/next/plus-menu.jpg)

### Palette

The row of tools above the diagram.

- 「選択」 (**Select**) — The normal state. Drag on an empty spot to select an area (Esc returns to this tool).
- 「移動」 (**Move**) — Drag to move the view (dragging with the middle button, or with the space key held down, also works).
- **Element tools**, such as 「部品定義」 (Part definition) and 「要求」 (Requirement) — Press one, then click in the diagram to place the element. Its declaration is written into the text. Which elements you can place depends on the kind of diagram.
- Internal block diagrams have 「部品を置く…」 (Place a part…), and sequence diagrams have 「ライフラインを追加…」 (Add a lifeline…) and 「シナリオ」 (Scenario).

If the file has no package, Modelith asks for a name, creates a package and places the element in it.

### Sub bar

The row to the right of the palette (below it when there is little room). What it shows depends on the kind of diagram.

- **Subject** — 「対象ブロック」 (Block) for internal block diagrams, 「シナリオ」 (Scenario) for sequence diagrams, 「アクション定義」 (Action definition) for activity diagrams and 「状態定義」 (State definition) for state machine diagrams.
- 「フェーズ」 (**Phase**) — Filters the diagram by phase. If the model has elements but no phases yet, 「フェーズ管理を始める」 (Start using phases) appears instead. → [Traceability and phases](/en/next/diagrams/traceability)
- 「トレースの抜け N 件」 (**N trace gaps**) — Selects the first requirement with a gap, brings it to the center, and shows in the inspector what is missing and how to fix it. → [Trace gaps](/en/next/diagrams/traceability#trace-gaps)
- 「新しい図を作成」 (**Create a new diagram**) — Choose a name and a kind. You can keep the elements and layout of the current diagram or start from an empty one (not shown while viewing a diagram you created). → [Creating a new diagram](/en/next/diagrams/create-diagram)
- 「線：直角」 / 「線：曲線」 (**Lines: right-angled / curved**) — Switches how lines are drawn (the same as 「線の形」 in the View menu).
- 「整列」 (**Arrange**) — Lays the diagram out automatically.

### Working in the diagram

- **Buttons at the top right** — 「＋」 zooms in, 「−」 zooms out, the icon with four corners fits the diagram to the screen, and the icon below it shows or hides the minimap at the bottom right. Hover to see their names. The View menu has the same items.
- **Scroll the mouse wheel** to move the view, and hold **Ctrl (⌘ on Mac)** while scrolling to zoom. On touch screens, pinch to zoom.
- **Click** an element to select it, and **Shift+click** to add it to or remove it from the selection. Drag elements to move them.
- **Right-click** for a menu that fits what is under the pointer. → [Working in diagrams, and exporting](/en/next/diagrams/editing)

### Inspector

Appears below the diagram when you select an element or line. It shows the kind (such as «part def»), the line number in the text and the name, with these operations:

- 「テキストで見る」 (**Show in text**) — Goes to the declaration in the text.
- 「名前を変更」 (**Rename**) — Changes the name everywhere it is used in the text. With a folder open, other files in the folder that use the name change too (they are opened as unsaved, so you can check before saving). Names may contain spaces and non-English characters (they are written in quotes in the text, like `'Electric Kettle'`).
- 「関係を追加」 (**Add relationship**) — Adds a relationship to the next element you click. → [Your first diagram](/en/next/guide/getting-started#_4-give-the-light-its-parts)
- 「削除」 (**Delete**) — Press again to delete the element from the text.
- With phases in the model, there is a field to choose the phase. Usages such as parts also have 「型の定義へ」 (Go to the type's definition).
- When you select a definition (a part definition, a requirement and so on), 「説明」 (**Description**) and 「属性」 (**Attributes**) appear below.
  - Description — Press 「説明を編集」 (Edit description; for requirements, 「要求の文章を編集」, Edit the requirement text), write, and press 「保存」 (Save). Saving it empty removes it. This changes `doc /* … */` in the text.
  - Attributes — Lists the attributes and their values. Press 「属性を追加」 (Add attribute) or 「編集」 (Edit) on a row, enter the name, type and value, and press 「保存」 (Save). 「削除」 (Delete) on a row removes it. This changes lines like `attribute mass : Real = 1500;` in the text.
- When you select a line, there is 「テキストで見る」 and, for lines whose shape you changed, 「線の形を元に戻す」 (Reset the line's shape). → [Changing the shape of a line](/en/next/diagrams/editing#changing-the-shape-of-a-line)
- When you select an element from another file, the inspector shows which file it is from and 「そのファイルを開く」 (Open that file). → [Multiple files](/en/next/guide/files#multiple-files)
- While guiding you through trace gaps, it starts with 「△ トレースの抜け 1 / N 件目」 (Trace gap 1 of N), what is missing and how to fix it, with 「関係を追加」 and 「テキストで見る」. 「‹」 and 「›」 move to the previous and next gap. → [Find and fix gaps in the diagram](/en/next/diagrams/traceability#find-and-fix-gaps-in-the-diagram)

![The inspector with the part definition Vacuum selected](/images/next/inspector.jpg)

## Text

The pane on the right. This SysML v2 text is **the master copy of the model**. Everything you do in the diagram or the tree is written back here.

- The top line shows the file name and the number of elements and relationships.
- Keywords, names, comments and so on are colored.
- When you stop typing, the diagram, the tree and the problem list are updated.
- Select an element in the diagram, and its declaration is marked in the text. Lines written by diagram operations stay highlighted for a while.

### Word help

Explains words in the text for people who do not know SysML v2 syntax. The explanations are in Japanese for now.

- It covers **keywords** (`part def`, `satisfy` and so on), **names of standard views** (such as `GeneralView`) and **common names from the standard library**.
- Hover over a word to see its meaning in a tooltip.
- The meaning of the word at the cursor is shown in the line below the text.
- On a phone, double-tap a word to select it and see its meaning.

![Hovering over requirement shows the explanation of a requirement definition](/images/next/word-help.jpg)

### Problem list

Below the text, the problems in the model are listed with line numbers. Press one to go to that line. It disappears when you fix the text.
With a folder open, the problems of the file you are viewing come first, followed by those of the other files, each under a heading with the file name and the number of errors and warnings. Press a row from another file to open it at that line.
Rows for trace gaps (△) take you to the requirement in the diagram and show the guide, if the diagram is visible (if you are on the text tab on a phone, they go to the line in the text).

| Mark | What it is | Example |
| --- | --- | --- |
| ⚠ | Errors (syntax mistakes, types or targets that cannot be found) | 「型「SuctionMoter」が見つかりません（motor）」 (type "SuctionMoter" not found), 「「;」がありません」 (";" is missing) |
| △ | Trace gaps, and check results from plugins (warnings) | 「この要求を満たす要素がありません（satisfy）」 (nothing satisfies this requirement) |
| ℹ | Syntax that is not supported yet, and check results from plugins (information) | Modelith tells you about syntax it cannot read yet |

![The problem list, showing a misspelled type and a missing semicolon](/images/next/problems.jpg)

Syntax that is not supported yet is not an error. Modelith tells you 「まだ扱えない」 (not supported yet), though some of it is skipped without a message. See [Supported syntax](/en/next/sysml/support).

#### Copy problems

You can copy problems as text in the form "file name:line: message", to paste into a bug report or a message to someone.

- Right-click a row, or select it and press Ctrl+C (⌘+C on Mac), to copy that row.
- 「すべてコピー」 (Copy all) above the list copies every problem in it.

```text
bicycle.sysml:5: 型「Wheal」が見つかりません（front）
```

(The message says that the type "Wheal" was not found.)

#### Severity of messages

With 「知らせの重さ…」 (Severity of messages…), in the View menu or above the problem list, you can choose how seriously each kind of message is shown.

| Kind | Default |
| --- | --- |
| Trace gap: links between upper and lower requirements (derivation) | Warning |
| Trace gap: an element that satisfies the requirement (satisfy) | Warning |
| Trace gap: a verification that checks the requirement (verify) | Warning |
| Syntax that is not supported yet | Information |
| Check rules (each rule of the loaded plugins) | As written in the rule |

- For each kind, choose 「既定」 (Default), 「エラー」 (Error), 「警告」 (Warning), 「情報」 (Information) or 「出さない」 (Don't show). The severity of syntax errors and missing types cannot be changed.
- Your choice is saved in the project settings (`modelith.json`), and applies to the whole team and to checks on the command line.
- You can choose after opening a folder and pressing 「プロジェクトにする」 (Make this a project). → [Projects](/en/next/guide/files#projects)

## On a phone

On narrow screens (760px or less), Modelith is a view for **reading and checking models**.

- Switch between 「ツリー」 (Tree), 「図」 (Diagram) and 「テキスト」 (Text) at the top.
- The menus are gathered into 「☰」 at the top left. Press it to list the menus, and press a heading to open it.
- The text opens **read-only**, so touching it does not bring up the keyboard. To change it, press 「編集」 (Edit) above the text. Press it again to go back to read-only.
- **Double-tap** a word in the text to see its meaning.
- In the ＋ menu, the name of the standard SysML v2 view is written in small letters below the name of each diagram.

<div class="figs">
<img class="phone" src="/images/next/phone-diagram.jpg" alt="A sequence diagram on a phone">
<img class="phone" src="/images/next/phone-plus-menu.jpg" alt="The ＋ menu on a phone, with SysML v2 view names below the diagram names">
<img class="phone" src="/images/next/phone-text.jpg" alt="The text on a phone. It is read-only, with an Edit button at the top right">
<img class="phone" src="/images/next/phone-menu.jpg" alt="The ☰ menu on a phone, listing File, Edit, View, Diagram, Plugins and Help">
</div>

## Keyboard

On a Mac, use ⌘ instead of Ctrl.

| Key | Operation |
| --- | --- |
| Ctrl+S | Save |
| Ctrl+Shift+S | Save as |
| Ctrl+O | Open a file |
| Ctrl+Z | Undo |
| Ctrl+Shift+Z, Ctrl+Y | Redo |
| Ctrl+A (in the diagram) | Select every element in the diagram |
| Delete, Backspace | Delete the selected elements and lines |
| F2, Delete (on a row under Diagrams in the sidebar) | Rename or delete a diagram you created |
| Ctrl+C (on a row of the problem list) | Copy that problem |
| Esc | Cancel a tool or adding a relationship, clear the selection, or close a menu (in the menu bar, 「☰」, 「＋」 and so on) or the export dialog |
| ←, → (with a menu open) | Go to the neighboring menu |
| ↑, ↓ (with a menu open) | Move between items |
| Space+drag | Move the view |
| ←, →, Home, End (on the diagram tabs) | Go to the neighboring, first or last diagram |
| ↑, ↓ (in the model tree) | Move between rows (Space selects, Enter opens the diagram) |

Tab moves between buttons, the diagram tabs, the model tree and so on.
While a dialog is open, Tab does not move to the screen behind it. Closing the dialog returns you to the button you were on.
