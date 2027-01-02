# Working in diagrams, and exporting

This page covers what works the same way in every diagram. Everything you do in a diagram becomes a change to the text (only the diagram's layout is saved in the layout file).
You can place and rename elements, and add and delete relationships, without writing any text.

## Selecting

- Click an element or line to select it. The inspector appears below the diagram, and the matching declaration is marked in the text.
- **Shift+click** adds to or removes from the selection. 「選択に追加」 (Add to selection) in the right-click menu also adds.
- Drag on an empty spot to select the elements in an area.
- **Ctrl+A** (⌘+A on Mac) or 「編集 → すべて選択」 (Edit → Select all) selects every element in the diagram.
- **Esc** clears the selection.

## Moving and lining up

- Drag elements to move them. Their positions are saved as the diagram layout ([Diagram layout](/en/next/guide/files#diagram-layout-the-layout-file)).
- With two or more selected, line them up with 「左揃え」 (Align left), 「上揃え」 (Align top), 「横に等間隔」 (Space evenly across) and 「縦に等間隔」 (Space evenly down) in the inspector, or with the matching items in the right-click menu.
- 「整列」 (Arrange) in the sub bar, 「図 → 整列」 (Diagram → Arrange), or 「この図を並べ直す」 (Arrange this diagram) when you right-click an empty spot, lays the diagram out automatically.
- Choose 「直角」 (right-angled) or 「曲線」 (curved) under 「線の形」 (Line style) in the 「表示」 (View) menu to change how lines are drawn. The choice is kept for next time. 「線：直角」 / 「線：曲線」 in the sub bar does the same.

## Changing the shape of a line

Select a line, and small handles appear at its bends and in the middle of its segments. Drag them to change the line's path.

| Operation | How |
| --- | --- |
| Add a bend | Drag the handle in the middle of a segment. A bend is added there |
| Move a bend | Drag the handle at the bend |
| Remove a bend | Double-click the handle at the bend |
| Move the end of a line | Drag the handle at the end to another edge of the same element |
| Return to the original shape | Select the line and press 「線の形を元に戻す」 (Reset the line's shape) in the inspector (shown only for lines you changed) |

- A line with added bends turns at right angles at those bends, even when the line style is curved.
- The new shape is saved with the diagram layout ([Diagram layout](/en/next/guide/files#diagram-layout-the-layout-file)). The text does not change. Added bends stay in place when you move elements.
- Exported images and draw.io files keep the changed shape.

## The view

- 「＋」 and 「−」 at the top right of the diagram zoom in and out, and the icon with four corners shows the whole diagram. 「拡大」 (Zoom in), 「縮小」 (Zoom out) and 「全体を表示」 (Fit to screen) in the 「表示」 (View) menu do the same.
- Scroll the mouse wheel to move the view, and hold Ctrl (⌘ on Mac) while scrolling to zoom. On touch screens, pinch to zoom.
- To drag the view, choose 「移動」 (Move) in the palette, hold down the space key, or use the middle mouse button.

### Minimap

The bottom icon at the top right of the diagram (or 「表示 → ミニマップ」, View → Minimap) shows a small picture of the whole diagram at the bottom right. Press it again, or press 「×」, to close it. A frame marks the area you are looking at.

## Adding, changing and deleting elements and relationships

| Operation | How |
| --- | --- |
| Place an element | Press a tool in the palette, then click in the diagram. Or right-click an empty spot and choose 「ここに要素を追加」 (Add an element here) |
| Add a relationship | Select an element, press 「関係を追加」 (Add relationship), click the other element, and choose the kind. Dragging from the 「＋」 on the edge of the selected element does the same |
| Rename | 「名前を変更」 (Rename) in the inspector or the right-click menu. Every place in the text that uses the name changes too. With a folder open, other files in the folder that use the name change as well (they are opened as unsaved, so you can check before saving) |
| Write a description | Select a definition (a part definition, a requirement and so on) and press 「説明を編集」 (Edit description; for requirements, 「要求の文章を編集」, Edit the requirement text) in the inspector. Write, then press 「保存」 (Save). Saving it empty removes it |
| Add or change attributes | Select a definition and use 「属性を追加」 (Add attribute), or 「編集」 (Edit) and 「削除」 (Delete) on a row, under 「属性」 (Attributes) in the inspector. Enter the name, type and value, and press 「保存」 (Save) |
| Delete | 「削除」 (Delete) in the inspector (press again to confirm) or in the right-click menu, or the Delete key. Select several and use 「まとめて削除」 (Delete all) to delete them together |
| Show in the text | 「テキストで見る」 (Show in text) in the inspector or the right-click menu |

Which relationships you can add depends on the kinds of the two elements. If there are none for the pair, a message says so.
Relationships between requirements and other elements (satisfy, verify, frame, derive) can be drawn from either end. The wording of the choices follows the direction you drew in.

| Choice | Line from → to | Text |
| --- | --- | --- |
| 「〜として持つ」 (Has as …) | Definition → definition | `part battery : Battery;` and so on |
| 「要求を満たす «satisfy»」 (Satisfies the requirement) | Part definition or part → requirement | `satisfy R by A;` |
| 「この部品で満たす «satisfy»」 (Satisfied by this part) | Requirement → part definition or part | `satisfy R by A;` |
| 「要求を検証する «verify»」 (Verifies the requirement) | Verification → requirement | `objective { verify R; }` |
| 「この検証で確かめる «verify»」 (Checked by this verification) | Requirement → verification | `objective { verify R; }` |
| 「関心事を扱う «frame»」 (Addresses the concern) | Requirement → concern | `frame concern c : C;` |
| 「この要求で扱う «frame»」 (Addressed by this requirement) | Concern → requirement | `frame concern c : C;` |
| 「この要求から導出する «derive»」 (Derived from this requirement) | Requirement → requirement (the line starts at the lower one) | `#derivation dependency from A to B;` |
| 「この要求へ展開する «derive»」 (Broken down into this requirement) | Requirement → requirement (the line starts at the upper one) | `#derivation dependency from B to A;` |
| 「信号・物理量を流す（flow）」 (Flow of a signal or quantity) | Part → part | `flow from a to b;` |
| 「この後に実行する（順序 succession）」 (Runs after this) | Between elements of an activity diagram | `first a then b;` |
| 「この状態から遷移する（transition）」 (Transition from this state) | Between states of a state machine diagram | `transition first a then b;` |

Names may contain spaces and non-English characters. Names with anything other than letters, digits and `_` are written in quotes in the text (for example `part def 'Electric Kettle';`).

## What the diagram has no tool for

You cannot add or change these in the diagram. **Write them in text.** They are then drawn, and you can select and delete them in the diagram.
Descriptions (`doc`), including the text of requirements, and attributes with their values can be edited in the inspector (see [Adding, changing and deleting elements and relationships](#adding-changing-and-deleting-elements-and-relationships) above).

| Item | Example in text | Details |
| --- | --- | --- |
| Specialization and similar | `part def RobotVacuum :> Vacuum;` | [Block definition diagram](/en/next/diagrams/block-definition#writing-it-in-text) |
| Dependencies, allocations, notes | `dependency A to B;`, `allocate A to B;`, `comment c about A /* … */` | [All](/en/next/diagrams/all#writing-it-in-text) |
| Constraint expressions, contents of calculations | `constraint def C { t >= 90 }` | [Control loop](/en/next/diagrams/control-loop#writing-it-in-text) |
| Connections and bindings, nested parts and their ports, renaming a part | `connect a.p to b.p;`, `bind a.x = b.y;` | [Internal block diagram](/en/next/diagrams/internal-block#writing-it-in-text) |
| Actions, starts, ends, decisions and so on | `then action sweep;`, `decide d;` | [Activity diagram](/en/next/diagrams/activity#writing-it-in-text) |
| States; triggers, conditions and actions of transitions | `state idle;`, `accept StartCommand` | [State machine diagram](/en/next/diagrams/state-machine#writing-it-in-text) |
| Events and their order | `event occurrence press;`, `first a.x then b.y;` | [Sequence diagram](/en/next/diagrams/sequence#writing-it-in-text) |
| Filters and rendering of diagrams you create | `filter @SysML::PartDefinition;`, `render asTreeDiagram;` | [Creating a new diagram](/en/next/diagrams/create-diagram#writing-it-in-text) |

## The right-click menu

![The menu shown when you right-click an element](/images/next/context-menu.jpg)

| Right-click on | Main items |
| --- | --- |
| An element | 「テキストで見る」 Show in text · 「名前を変更」 Rename · 「関係を追加…」 Add relationship… · 「選択に追加」 Add to selection · 「〜で開く」 Open in … · 「フェーズ」 Phase · 「削除」 Delete (in diagrams you created, 「この図から外す」 Remove from this diagram and 「モデルから削除」 Delete from the model) |
| Several selected elements | 「左を揃える」 Align left · 「上を揃える」 Align top · 「横に等間隔で並べる」 Space evenly across · 「縦に等間隔で並べる」 Space evenly down · 「フェーズをまとめて設定」 Set phase for all · 「まとめて削除」 Delete all |
| A line | 「テキストで見る」 Show in text · 「関係を削除」 Delete relationship (for messages in a sequence diagram: 「名前・型を編集」 Edit name and type, 「上へ移動」 Move up, 「下へ移動」 Move down) |
| A port or connection point | 「向き」 Direction (in, out, both) and 「ポートを削除」 Delete port · 「ポートにする…」 Make it a port… and 「接続点を外す」 Detach |
| An empty spot | 「ここに要素を追加」 Add an element here (in internal block diagrams, 「ここに部品を置く」 Place a part here) · 「すべて選択」 Select all · 「この図を並べ直す」 Arrange this diagram · 「全体を表示」 Fit to screen |

## Undo

Undo with the button at the top left (an arrow curving left, or Ctrl+Z), and redo with the one next to it (an arrow curving right, or Ctrl+Shift+Z or Ctrl+Y). 「元に戻す」 (Undo) and 「やり直す」 (Redo) in the 「編集」 (Edit) menu do the same. Diagram operations and text edits share one history. Each file has its own history of up to 200 steps.

## Exporting

「ファイル → エクスポート…」 (File → Export…) downloads the diagram you are viewing as a file. You can also copy it to the clipboard as an image.

1. Show the tab of the diagram you want, and choose 「エクスポート…」 (Export…) in the 「ファイル」 (File) menu.
2. Choose a file name and format. The name is filled in from the diagram's name. For images, you can also choose the area, scale and background.
3. Press 「エクスポート」 (Export) to download the file.

![The export dialog, where you choose a file name and format](/images/next/export-dialog.jpg)

| Format | What you get | Good for |
| --- | --- | --- |
| SVG image (.svg) | An image that stays sharp at any size | Documents and web pages |
| PNG image (.png) | An image | Documents, slides and chat. The background can be transparent |
| JPEG image (.jpg) | An image | Places that do not accept PNG. The background is white |
| draw.io (.drawio) | A draw.io (diagrams.net) file | Opening in draw.io and drawing more by hand |

| Setting | Choices | Formats |
| --- | --- | --- |
| 「範囲」 (Area) | The whole diagram, or the selected elements (only when something is selected; not in sequence diagrams) | SVG, PNG, JPEG |
| 「倍率」 (Scale) | 1×, 2× or 3× (2× at first) | PNG, JPEG |
| 「背景」 (Background) | White or transparent | SVG, PNG |

- The file extension changes with the format.
- If the diagram is so large that the browser cannot create an image at the chosen scale, the scale is lowered, and the message about the download says so.
- draw.io files include activity diagrams, state machine diagrams, and the events and order of sequence diagrams with their symbols.
- Changes to an exported file do not come back to the Modelith model. Change the model in Modelith's diagram or text.

### Copy as an image

Press 「画像をコピー」 (Copy image) in the export dialog to put the diagram on the clipboard as a PNG image. A message confirms the copy, and you can paste it into a document or chat.

- This is available when an image format (SVG, PNG or JPEG) is chosen. It uses the area, scale and background you chose.
- Some browsers cannot copy images. If a message says the image could not be copied, export a PNG image instead.
