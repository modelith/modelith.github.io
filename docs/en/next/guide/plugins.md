# Check rules and plugins

Plugins add features to Modelith. There are two kinds today.

| Kind | What it does | Contains a program? |
| --- | --- | --- |
| **Check-rule plugins** | Report elements that break your team's rules, such as "every requirement needs something that satisfies it", in the problem list | No (rules are written in YAML) |
| **Plugins that add features to the screen** | Add commands, model checks, text edits, and import and export of other file formats | Yes (TypeScript) |

This page is for people who **use** plugins. It explains how to add, enable and permit them. To make one, see [For plugin authors](#for-plugin-authors).

## Open the plugin list

Choose 「プラグイン → プラグインの一覧…」 (Plugins → Plugin list…). With a project folder open, you can also open it from 「プラグイン」 (Plugins) in the explorer.

For each plugin, the list shows:

- its name, where it was added (this project or this browser), its ID and its version
- its status: 「有効」 (enabled), 「エラーあり」 (has errors), 「未追加」 (not added), 「バージョン不一致」 (version mismatch), 「無効」 (disabled) or 「プロジェクトを優先」 (project takes priority)
- how many rules or commands it has, the permissions it uses, and any errors
- a 「有効」 (Enabled) checkbox and a 「削除」 (Remove) button. Plugins that add features to the screen also have 「開始」 (Start), 「停止」 (Stop) and 「許可する…」 (Allow…)

## Add a plugin

1. Have the plugin's folder (the one with `modelith-plugin.json`) on your computer.
2. Press 「追加…」 (Add…) in the list and choose the plugin's folder.
3. Check the plugin's name, version and description (and, for plugins that add features to the screen, the permissions it uses). Choose **where to add it** and press 「追加する」 (Add).

| Where | Stored in | Who can use it |
| --- | --- | --- |
| 「このプロジェクト」 (**This project**, the default) | Copied to `.modelith/plugins/<ID>/` in the project folder and registered in the project settings (`modelith.json`) | The whole team, if you share the folder through Git or similar |
| 「このブラウザ」 (**This browser**) | Saved inside this browser | Only you, in any project, even with no folder open |

- "This project" is available when a folder is open in Chrome or Edge. If the folder is not a project yet, the same dialog turns it into one first (it asks for a project name).
- Safari and Firefox cannot open folders, so plugins are added to "This browser".
- If the same plugin ID is in both places, the project's copy is used, and the browser's copy is marked 「プロジェクトを優先」 (project takes priority).
- Adding from a zip file is not possible yet.
- A plugin may state which Modelith versions it works with (for example `"engines": { "modelith": ">=0.2.0, <0.3.0" }` in `modelith-plugin.json`). If your version is outside that range, the plugin does not run, and the list shows 「エラーあり」 (has errors) with the reason.

### Missing plugins

If a plugin named in the project settings has not been added, or its version differs, the explorer and the problem list tell you. You can add it from there with 「追加…」 (Add…).

## Enable, disable and remove

- The 「有効」 (Enabled) checkbox turns a plugin on and off. Results from a disabled plugin are no longer shown. The setting is saved in `modelith.json` for project plugins, and in this browser for browser plugins.
- 「削除」 (Remove) removes the plugin. If it stored data in this browser, you can choose to keep or delete that data (it is kept by default).

## See check results

Results of check rules appear in the problem list below the text, with the plugin and rule they come from. For example, this reports that nothing satisfies the requirement KeepPressure:

```text
⚠ 3 行目：要求「KeepPressure」を満たす要素がありません（プラグイン「トレーサビリティのチェック」のルール req-has-satisfier）
```

- Press an entry to go to that element's line. When you fix the text, the check runs again and the entry disappears.
- Mistakes in a rule or in a plugin's settings are also shown in the problem list and the plugin list, with the file and line.

## Plugins that add features to the screen

### Permission to run

Before a plugin with a program runs for the first time, Modelith shows its name, author, version and permissions and **asks whether to run it**.

| What the permission allows | Value in the manifest |
| --- | --- |
| No additional permissions | (none) |
| Receive the parsed model (elements and relationships) and report results in the problem list | `model:read` |
| Change the text of the model (changes can be undone) | `edits:propose` |
| Communicate with the outside, such as the internet | `network` |
| Store the plugin's own data in this browser | `storage` |

- For plugins that can communicate with the outside, the dialog clearly says that the plugin can send your model outside.
- Your answer is remembered in this browser. You are asked again if the plugin needs more permissions, or if the version or files of a plugin with network access change.
- Plugins you did not allow are marked 「許可されていません」 (not allowed) in the list. Press 「許可する…」 (Allow…) to be asked again.

Plugins run isolated from the app and can use only the permissions you granted. A plugin without network permission cannot communicate with the outside, and no plugin can touch the app's drafts or the folder you have open.

### Commands, import and export

Features added by running plugins appear in the 「プラグイン」 (Plugins) menu, below 「プラグインの一覧…」 (Plugin list…).

- 「プラグインのコマンド」 (**Plugin commands**) — Runs a command. Text changes made by a plugin can be reverted with a single undo.
- 「プラグインでインポート」 (**Import with a plugin**) — Choose a file in a format the plugin supports. The result opens as a new untitled file (open files are not changed).
- 「プラグインでエクスポート」 (**Export with a plugin**) — Exports the model, or the diagram you created if you are viewing one, in a format the plugin supports, and downloads it.

## For plugin authors

See the developer documents for how to make a plugin.

- [Writing check rules](https://github.com/modelith/modelith/blob/dev/docs/reference/check-rules.md) (in Japanese) — the YAML format of rules and where to put them
- [Making a TypeScript plugin](https://github.com/modelith/modelith/blob/dev/docs/reference/script-plugins.md) (in Japanese) — the manifest, permissions, and talking to the host
- [plugin-sdk](https://github.com/modelith/plugin-sdk) — the contract with plugins (type definitions, JSON Schema and `@modelith/plugin-sdk`), under the MIT License
- [plugin-template](https://github.com/modelith/plugin-template) — a starting point for plugins (in preparation)
