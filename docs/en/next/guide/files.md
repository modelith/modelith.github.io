# Files and folders

A Modelith model is a SysML v2 text file (`.sysml`). The layout of its diagrams (where elements sit) is saved in a separate file with the same name (`.layout.json`).
Work with files from 「ファイル」 (File) in the menu bar at the top left, and from the explorer on the left.

| Operation | Menu | Key |
| --- | --- | --- |
| New file | 「ファイル → 新しいファイル」 (or 「＋」 in the explorer) | |
| Open a file | 「ファイル → ファイルを開く…」 | Ctrl+O |
| Open a folder | 「ファイル → フォルダを開く…」 (Chrome, Edge) | |
| Open a recent folder | 「ファイル → 最近開いたフォルダ」 (or ▾ on the folder heading) | |
| Close the folder | 「ファイル → フォルダを閉じる」 (or ▾ on the folder heading) | |
| Save | 「ファイル → 保存」 | Ctrl+S |
| Save as | 「ファイル → 名前を付けて保存…」 | Ctrl+Shift+S |
| Auto save | 「ファイル → 自動保存」 (check it) | |
| Close a file | 「×」 under 「開いているファイル」 (Open files) in the explorer | |
| Rename, delete | Right-click a file or folder in the explorer | F2 (rename) |

## Differences between browsers

| | Chrome, Edge | Safari, Firefox |
| --- | --- | --- |
| Open a folder | Yes. Lists the files in it, and lets you edit and save them directly | No |
| Open a file | Choose a file, and save over it | Loads the file |
| Save | Writes to the original file | Downloads |
| Diagram layout | Saved together with the model when a folder is open | Two files are downloaded: the model and the layout |
| [Projects](#projects) | Yes | No |

## New files

「ファイル → 新しいファイル」 (File → New file) opens an empty file, such as `untitled-1.sysml`.
It has no save location yet, so its contents are kept automatically as **a draft in this browser** (it comes back the next time you open Modelith; empty files are not kept).

With a folder open, press 「＋」 next to the folder's name in the explorer to create a file directly in the folder.
Enter a name ending in `.sysml`, such as `model.sysml`. A name like `models/a.sysml` creates the file in a subfolder.
You can also right-click a subfolder and choose 「新しいファイル…」 (New file…) to create it there (→ [The right-click menu](#the-right-click-menu)).

::: warning A draft is not a file on your computer
Drafts exist only inside this browser. Clearing the browser's data deletes them. Save what you need with 「名前を付けて保存」 (Save as).
If the browser's storage is full and a draft cannot be kept, Modelith tells you 「下書きを保存できません」 (The draft cannot be saved). Use 「名前を付けて保存」 then, too.
:::

## Open a file

Choose 「ファイル → ファイルを開く…」 (File → Open file…, or Ctrl+O) and select a `.sysml` or `.kerml` file.

- **Chrome, Edge** — You can save over the file you chose. But when you open just a single file, there is no place to save the diagram layout. The explorer shows 「配置は未保存」 (layout not saved), and when you save, Modelith asks you to open the folder that contains the file.
- **Safari, Firefox** — The file is loaded (you can select several at once), and saving means downloading. If you select the layout file (`.layout.json`) together with the model, the layout comes back too.

## Open a folder

In Chrome and Edge, 「ファイル → フォルダを開く…」 (File → Open folder…), or 「フォルダを開く」 (Open folder) in the explorer, opens a folder on your computer as in VS Code.

- The explorer shows a tree of the `.sysml` and `.kerml` files in the folder and the folders that contain them (and empty folders you just created).
- **One click opens a file as a preview** (its name is in italics). Clicking another file once replaces it, so looking through files does not pile up open ones. **Double-click** a file or **edit** it to keep it open.
- The browser asks whether Modelith may edit files in the folder. If you allow it, you can save over them.
- The next time you open Modelith, it starts with that folder and the files you had open. → [Continue where you left off](#continue-where-you-left-off)
- Folders you open are added to the [list of projects](#list-of-projects), so you can switch between them later.
- Files that another app added to or removed from the folder show up when you return to the screen. To refresh right away, press 「↻」 (Refresh the list).

## The right-click menu

With a folder open, right-click a file or folder in the explorer to open a menu.

| Right-click on | Menu items |
| --- | --- |
| A file | 「開く」 (Open), 「名前の変更」 (Rename), 「削除…」 (Delete…), 「パスのコピー」 (Copy path), 「相対パスのコピー」 (Copy relative path) |
| A subfolder | 「新しいファイル…」 (New file…), 「新しいフォルダ…」 (New folder…), 「名前の変更」, 「削除…」, 「パスのコピー」, 「相対パスのコピー」 |
| The heading of the open folder | 「新しいファイル…」, 「新しいフォルダ…」, 「パスのコピー」 |

- **Open** — Opens the file and keeps it open, rather than as a preview.
- **New file…, New folder…** — Asks for a name and creates it inside that folder.
- **Copy path** — Copies the path starting from the name of the open folder (such as `my-models/parts/wheel.sysml`). Browsers do not reveal where a folder is on your computer.
- **Copy relative path** — Copies the path from inside the open folder (such as `parts/wheel.sysml`).

### Rename

Edit the name in the explorer in one of these ways:

- Click the name of the file you are viewing once more. (After a moment it becomes editable. Two quick clicks count as a double-click.)
- Select a file or folder and press **F2**.
- Right-click and choose 「名前の変更」 (Rename).

For a file, the part before the extension (`.sysml`) is selected at first. Press **Enter** to accept or **Esc** to cancel.
Names that are empty, contain characters such as `/`, already exist in the same place, or do not end in `.sysml` or `.kerml` are not accepted. The reason is shown below the name.

These follow the new name:

- the open file (unsaved changes are kept)
- the diagram layout file (`name.layout.json`)
- the diagram tabs remembered for the file

Renaming a folder moves all the files in it to the folder with the new name.

### Delete

Right-click and choose 「削除…」 (Delete…), or select a file or folder and press **Delete**.
Modelith shows the name and warns that it cannot be undone, then asks you to confirm.

- Deleting a model file also deletes its diagram layout file.
- If the file was open, it is closed. The confirmation also says so if there are unsaved changes.
- Deleting a folder deletes everything in it.

## List of projects

In Chrome and Edge, Modelith remembers up to 10 folders you opened, most recent first. This is called 「プロジェクトの一覧」 (the **list of projects**). Folders you turned into projects also show the project name.

### Switch or close a folder

Press the heading of the open folder (the folder or project name with ▾) to open a menu:

- The other folders in the list — press one to switch to it
- 「ほかのフォルダを開く…」 (Open another folder…)
- 「フォルダを閉じる」 (Close folder)
- 「このフォルダを削除…」 (Delete this folder…) (→ [Delete a whole folder](#delete-a-whole-folder))

You can also use 「最近開いたフォルダ」 (Recent folders) and 「フォルダを閉じる」 (Close folder) in the 「ファイル」 (File) menu.
Open files stay open when you switch or close a folder, and unsaved changes are not lost.

### When no folder is open

The explorer shows the list of projects.

- Press a row to open that folder. The browser may ask whether to allow editing it.
- Press 「×」 to remove it from the list. The folder and its contents are not touched.
- If a folder cannot be opened because it was moved or deleted, Modelith tells you and asks whether to remove it from the list.

### Delete a whole folder

「このフォルダを削除…」 (Delete this folder…) in the ▾ menu deletes the open folder and every file in it from your computer.
This cannot be undone, so Modelith asks twice.

1. It explains that everything in the folder will be deleted (including images, documents and other files that are not models), that this cannot be undone, and which unsaved changes will be lost. Press 「削除に進む」 (Continue to delete).
2. Type the folder's name and press 「削除する」 (Delete). If the name does not match, nothing is deleted.

The files in the folder are closed, the folder is closed, and it is removed from the list of projects.
If the browser cannot delete the folder itself, nothing is deleted and Modelith tells you so.

## Continue where you left off

When you reopen Modelith, it continues from last time. These come back:

- the folder you had open, and the files you had open in it (Chrome, Edge)
- files without a save location (new files and samples), from their drafts
- the file you were viewing, and its diagram tabs

### "Open the last session"

Reading a folder again may need the browser's permission, for example after you closed and reopened the browser.
Modelith then says that you can continue from last time. Press 「前回の続きを開く」 (Open the last session) and allow editing of the folder to continue.

To do something else instead, choose 「新しいファイル」 (New file), 「ファイルを開く」 (Open file), 「フォルダを開く」 (Open folder) or 「サンプルを開く」 (Open a sample) on the same screen.

### When a file is missing

If a file you had open was deleted or renamed outside Modelith, it is not opened, and a message says it was not found. The other files come back as usual.
If the whole folder was moved or deleted, a message says the last folder could not be opened.

### Start with a sample

To always start with a sample instead of your last session, check 「起動時にサンプルを開く」 (Open a sample at startup) in the 「ファイル」 (File) menu.
Files without a save location still come back from their drafts.

## Save

Save with 「ファイル → 保存」 (File → Save, or Ctrl+S).

- **Files with a save location** are written to the original file. The diagram layout is saved in the `.layout.json` next to it.
- **New files** ask where to save in Chrome and Edge. If no folder is open, choose one, then enter a file name in 「名前を付けて保存」 (Save as). In Safari and Firefox, the file is downloaded.

「名前を付けて保存…」 (Save as…, or Ctrl+Shift+S) saves under another name.

### Unsaved changes

A file with unsaved changes has a `●` next to its name in the explorer and above the text. If you try to close the page with unsaved changes, the browser asks first.
If you close a file with unsaved changes, choose 「保存する」 (Save), 「保存しない」 (Don't save) or 「やめる」 (Cancel).

### Auto save

Check 「ファイル → 自動保存」 (File → Auto save) to save automatically one second after you stop editing.
If auto save fails, for example because permission to edit the folder expired, a message tells you which file could not be saved and why, and the unsaved mark (`●`) stays.

### When another app changes a file

- When you return to the screen, files without unsaved changes are read again. A message lists the names of all files that changed, not just the one you are viewing.
- Files with unsaved changes get a `⚠`. When you save, 「ファイルが他で変更されています」 (The file was changed elsewhere) appears. Choose 「やめる」 (Cancel), 「ファイルの内容を読み込む（自分の変更を捨てる）」 (Load the file and discard my changes) or 「自分の内容で上書きする」 (Overwrite with my version). Modelith never overwrites silently.
- If a file changes in another app while Modelith is on screen, the same dialog appears **when you start editing** that file. Choose 「ファイルの内容を読み込む（いま入力した変更を捨てる）」 (Load the file and discard what I just typed) or 「このまま編集する」 (Keep editing). If you keep editing, you can choose whether to overwrite when you save.
- The same dialog appears on saving if the diagram layout file (`.layout.json`) was changed in another app.
- If an open file was deleted or moved in another app, a message says so when you return to the screen. The contents and layout stay on screen as a file without a save location. Save it to choose a folder and name again.

## Diagram layout (the layout file)

Where you moved elements to is not written into the model file. It goes into a separate file with the same name.

```text
my-models/
  bicycle-light.sysml         ← the model (SysML v2 text)
  bicycle-light.layout.json   ← the diagram layout (positions of elements)
```

- Elements that have not been placed yet are arranged automatically.
- With a folder open, the layout is saved together with the model.
- A model opens fine without its layout file (the diagrams are arranged automatically).
- The model file changes only when you change the model. Moving elements around does not change it.

::: details Layout files opened in different versions of Modelith
You may open the same folder in different versions of Modelith (stable, release candidate, preview). If a layout file has content from another version that this one does not know, that content is kept when you move elements and save.

If a layout file cannot be read, or uses features this version cannot handle, Modelith tells you and does not write to it (moving elements then does not save the layout).

When you adjust the bends of a line or where it attaches, `"requires": ["edge-shapes"]` is written in the layout file. Versions that do not know about line adjustments (such as 0.1.0-rc.3) open such a file but do not write to it. The entry disappears when you undo the adjustments.
:::

::: details Files saved by earlier versions
0.1.0-alpha.1 wrote the diagram layout into the model file. When you open such a file, Modelith asks once whether to move the layout to a separate file: 「移して整理する」 (Move it) or 「そのままにする」 (Leave it as is). The file works either way.
:::

## When no file is open

When you close the last file, 「開いているファイルはありません」 (No files are open) appears. Modelith does not create a new file on its own.
From here you can choose 「新しいファイル」 (New file), 「ファイルを開く」 (Open file), 「フォルダを開く」 (Open folder; Chrome and Edge) or 「サンプルを開く」 (Open a sample).

![The screen shown when no files are open](/images/next/files-no-document.jpg)

If you quit with everything closed, Modelith starts from the same screen next time.
You can open the sample models at any time with 「ファイル → サンプルを開く」 (File → Open a sample). Choose one from the list and press 「開く」 (Open), and the diagrams mentioned in its description open as tabs. Samples open as new files, so the files in your folder do not change.

| Sample | What it shows |
| --- | --- |
| 「入門：要求のトレース（自転車のライト）」 (Basics: tracing requirements, bicycle light) | Derives requirements from what the user wants, and links them to the parts that satisfy them and the tests that check them |
| 「入門：構造と接続（卓上扇風機）」 (Basics: structure and connections, desk fan) | Parts, ports and interfaces, and how parts are connected |
| 「入門：振る舞い（自動ドア）」 (Basics: behavior, automatic door) | States and transitions, a flow of actions, and exchanges between parts |
| 「家電：電気ケトル」 (Appliance: electric kettle) | The largest sample, with requirements, structure, control, behavior and verification in one model |
| 「モビリティ：配送ドローン」 (Mobility: delivery drone) | Requirements, structure, behavior and verification, smaller than the kettle |

## Projects

When you open a folder in Chrome or Edge, 「プロジェクトにする」 (Make this a project) appears below the folder's name in the explorer.
Press it and enter a project name. Modelith creates the settings file `modelith.json` at the top of the folder and shows the project name in the explorer.

```json
{
  "name": "Water supply system",
  "plugins": {
    "jp.example.trace": { "version": "0.1.0", "enabled": true }
  }
}
```

- The settings file holds the project name and the plugins the project uses.
- Share the whole folder through Git or similar, and everyone on the team uses the same settings and plugins.
- Folders without a settings file work as before.

See [Check rules and plugins](/en/next/guide/plugins) for how to add plugins.

## Multiple files

You can keep several files open and switch between them in the explorer. Unsaved changes are not lost when you switch.
Diagram tabs are remembered per file. When you switch files, you return to the tab you last had open for that file.

With a folder open, the `.sysml` and `.kerml` files in it are read as **one model**.

- Use top-level elements of other files by name. For elements inside a package, import them (`import Parts::*;`) or use a name like `Parts::Wheel`.
- Elements from other files appear in diagrams with a tag showing the file name. You can edit only the elements of the file you are viewing. Select an element from another file and press 「そのファイルを開く」 (Open that file) in the inspector to go there.
- The problem list shows the problems of the file you are viewing, followed by those of the other files in the folder, file by file. In the explorer, names of files with errors are red, those with only warnings are yellow, and the number of problems is shown.

```sysml
// parts.sysml
package Parts {
    part def Wheel;
}
```

```sysml
// bicycle.sysml
package Bicycle {
    import Parts::*;
    part def Bike {
        part front : Wheel;
    }
}
```
