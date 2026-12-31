# FAQ and troubleshooting

## Can I use Modelith in English?

The manual is available in English. The app's menus, buttons and messages are in Japanese for now, and an English version is planned for 0.4.0 ([roadmap](/en/roadmap)). This manual gives the English meaning of each label, and [Menu bar](/en/next/guide/screen#menu-bar) lists every menu item.
Models are SysML v2 text, so you can write names and descriptions in any language. Put names with characters other than letters, digits and `_` in quotes (`'…'`).

## Modelith does not start, or stays on 「読み込み中…」

- While it starts, the screen shows 「読み込み中…」 (Loading…). It usually goes away in a few seconds.
- If it is still not ready after 15 seconds, a message suggests that the connection is slow or the browser is old. Reload the page.
- If you see 「Modelith を起動できませんでした」 (Modelith could not start), reload the page or use the latest version of Chrome, Edge, Firefox or Safari. → [Requirements](/en/next/guide/what-is-modelith#requirements)

## I cannot save

- **You are using Safari or Firefox** — Only Chrome and Edge can open a folder and save over its files. In Safari and Firefox, saving means downloading. To continue, open the downloaded file with 「ファイルを開く…」 (Open file…). → [Differences between browsers](/en/next/guide/files#differences-between-browsers)
- **You are editing a new file or a sample** — It has no save location, so it exists only as a draft in this browser. Save it with 「ファイル → 名前を付けて保存…」 (File → Save as…).
- **It says 「配置は未保存」 (layout not saved)** — When you open just a single file, there is no place to save the diagram layout. Follow the message that appears when you save, and open the folder that contains the file. The text of the model has been saved.
- **It says 「ファイルが他で変更されています」 (The file was changed elsewhere)** — Another app changed the file after you opened it. Choose 「ファイルの内容を読み込む（自分の変更を捨てる）」 (Load the file and discard my changes) or 「自分の内容で上書きする」 (Overwrite with my version).
- **It says 「保存できませんでした：…」 (Could not save: …)** — The part after "：" says what happened and what to do. If you do not have permission to edit the folder or file, open it again and allow editing when the browser asks. If the file is in use by another app, close that app and save again.

## I cannot open a folder

- Opening folders works only in Chrome and Edge. In Safari and Firefox, the explorer says that this browser cannot open folders.
- If you did not allow access when the browser asked, press 「フォルダを開く」 (Open folder) again and allow it.
- Browsers do not allow some folders, such as system folders, to be opened. Create a folder for your models under Documents or a similar place.
- The explorer lists only `.sysml` and `.kerml` files. If it says 「モデルのファイル（.sysml）がありません。」, there are no model files in the folder.

## I want to edit on a phone

On phones and other narrow screens, Modelith is a view for reading and checking models. The text opens read-only.
To change it, press 「編集」 (Edit) above the text. Press it again to go back to read-only.
Phone browsers cannot open folders, so saving means downloading. → [On a phone](/en/next/guide/screen#on-a-phone)

## The diagram is messy or hard to read

- Press 「整列」 (Arrange) in the sub bar (or 「図 → 整列」) to lay the diagram out automatically.
- If the diagram runs off the screen, press the icon with four corners at the top right of the diagram (or 「表示 → 全体を表示」, View → Fit to screen).
- If lines overlap, try switching between 「直角」 (right-angled) and 「曲線」 (curved) under 「線の形」 (Line style) in the View menu. 「線：直角」 / 「線：曲線」 in the sub bar does the same.
- If there are too many elements, use 「新しい図を作成」 (Create a new diagram) to make a diagram with only the ones you want to see ([Creating a new diagram](/en/next/diagrams/create-diagram)). You can also filter by phase.
- Deleting the layout file (`.layout.json`) returns every diagram to its automatic layout. The model does not change.

## An element does not appear in the diagram

- Each kind of diagram shows certain elements. For example, a part definition does not appear in the traceability diagram unless it satisfies a requirement. → [Kinds of diagrams and how to open them](/en/next/diagrams/)
- If you select an element in the text and a message says it is not in the current diagram, that diagram does not show that kind of element.
- Check the problem list for errors or 「まだ扱えない」 (not supported yet). Syntax that is not supported yet does not appear in diagrams. → [Supported syntax](/en/next/sysml/support)
- Elements from other files are available only when you have opened the folder that contains them. For elements inside a package, use `import` or a name like `Parts::Wheel`. → [Multiple files](/en/next/guide/files#multiple-files)

## It says 「トレースの抜け」 (Trace gaps)

This appears when a requirement with a phase has no part that satisfies it, no verification that checks it, or no link to an upper or lower requirement.

- Press 「トレースの抜け N 件」 (N trace gaps) in the sub bar. It selects a requirement with a gap, and the inspector shows what is missing and how to fix it.
- Press 「関係を追加」 (Add relationship) in the guide and click the missing element to choose a relationship that closes the gap. 「‹」 and 「›」 move between gaps.
- To check in the text, press 「テキストで見る」 (Show in text).

→ [Trace gaps](/en/next/diagrams/traceability#trace-gaps)

## Where is the model I wrote?

- Models you saved after opening a folder or file are in that file.
- Files without a save location (new files and samples) are drafts inside this browser. Other browsers and computers cannot see them.
- Modelith does not send your models anywhere. → [Your data](/en/next/guide/what-is-modelith#your-data)

## Can my company use Modelith?

Yes. It is free and needs no account.

- **License**: Modelith is open source under AGPL-3.0 with a plugin exception. → [License and trademarks](/en/license)
- **Your models**: the browser app does not send models anywhere. They stay in your own files. The usage data sent to improve Modelith (such as how many times a feature was used) contains no model contents, names or file names. → [Privacy](/en/privacy)
- **File format**: models are SysML v2 text (`.sysml`), so you can manage them in Git. Diagrams can be exported as PNG, JPEG, SVG and draw.io files.
- **Team rules**: check-rule plugins can report breaches of rules such as "every requirement needs an element that satisfies it and a verification" in the problem list. → [Check rules and plugins](/en/next/guide/plugins)

If your company would like to support development, a Corporate Sponsor on [GitHub Sponsors](/en/sponsor) gets its logo and a link in the README. Please send questions to `contact@modelith-studio.org`.

## Bug reports and requests

Please use [GitHub Issues](https://github.com/modelith/modelith/issues/new/choose). English is welcome. 「ヘルプ → 不具合を報告（GitHub）」 (Help → Report a bug) opens a draft report with your version, browser and OS filled in (the app sends nothing; you read the draft and submit it on GitHub). For requests, use 「ヘルプ → 要望を送る（GitHub）」 (Help → Send a request).
It helps if a report includes:

- the Modelith version (shown near the bottom of 「ヘルプ」 (Help), for example `0.3.0-rc.2`)
- your browser and OS (for example Chrome 141, Windows 11)
- the steps you took, what happened, and what you expected
- a small model that reproduces the problem (without company or personal secrets)

## Reporting security issues

If you find a security issue, such as a model being sent outside or a plugin escaping its isolation, please do not open a public issue. Use a [private report](https://github.com/modelith/modelith/security/advisories/new) (GitHub security advisories).

## Test results

「ヘルプ → このバージョンのテスト結果」 (Help → Test results for this version) shows which requirements' tests pass in the version you are running.
