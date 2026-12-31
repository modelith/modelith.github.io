# Your first diagram

There are three ways to work in Modelith, and all of them build the same model.

| Way | Good for | Where to read |
| --- | --- | --- |
| **Diagrams only** | People who do not know SysML v2 syntax. Place boxes from the palette and draw lines | This page |
| **Text only** | People who know the syntax, or want to track changes in Git. Type text and the diagram is drawn | [Writing in text only](/en/next/guide/text-and-diagram#writing-in-text-only) |
| **Both** | People who want to add things in the diagram and fix the details in text | [Moving between diagram and text](/en/next/guide/text-and-diagram#moving-between-diagram-and-text) |

Whichever you choose, you end up with the same SysML v2 text file (`.sysml`), and you can switch at any time.

This page uses a bicycle light as an example. In about ten minutes, and **using only the diagram**, you will place a requirement and some parts, relate them, and save the result to a file.
The only things you type are the names of elements and of the file. We use Chrome or Edge here (the differences in Safari and Firefox are described at the end).

::: info The app is in Japanese for now
Labels are shown as they appear on screen, followed by their meaning in English, like 「ファイル」 (File).
:::

::: tip You only need to read the text
As you work in the diagram, SysML v2 text is written for you in the pane on the right. In this tutorial you only look at the result. You do not have to write any text.
:::

## 1. Open Modelith and create a new file

Open [https://modelith.github.io/modelith/](https://modelith.github.io/modelith/) in your browser. The first time, you see a sample model (an electric kettle) and a card titled 「はじめての方へ」 (For first-time users). You can try the three things it suggests first, or close it with 「×」.

In the menu bar at the top left, press 「ファイル」 (File) and choose 「新しいファイル」 (New file).
An empty file, `untitled-1.sysml`, opens and appears under 「開いているファイル」 (Open files) in the explorer on the left.

Next, press 「＋」 to the right of the diagram tabs and choose 「すべて」 (All). This is the diagram where you can place any kind of element.

![A new file with the "All" diagram open. The diagram shows buttons to place a part, place a requirement, and see samples](/images/next/tutorial-1-new-file.jpg)

::: tip There is no save location yet
A new file has no save location. Until you save it, it is kept automatically as a draft in this browser (it comes back the next time you open Modelith, even after closing the browser). You will save it in step 7.
:::

## 2. Place a requirement

First, place the requirement "lights the road well enough at night".

1. In the row of tools above the diagram (the palette), press 「要求」 (Requirement). In an empty diagram, the 「要求を置く」 (Place a requirement) button does the same.
2. Click an empty spot in the diagram.
3. The dialog 「パッケージを作成します」 (Create a package) appears, because elements live inside a package (a container for the elements of a model). Enter `BicycleLight` as the package name and press 「作成して配置」 (Create and place).

![The dialog for creating a package, with BicycleLight as the package name](/images/next/tutorial-2-package.jpg)

The requirement's box is placed, and a name field appears below the diagram. Enter `BrightEnough` and press Enter (or press 「変更する」 (Change)).

![The requirement BrightEnough has been placed. A package and a requirement def were written into the text](/images/next/tutorial-3-requirement.jpg)

Look at the text on the right: the following was written for you. The package does not show in the diagram. It is at the top of the model tree.

```sysml
package BicycleLight {
    requirement def BrightEnough {
        doc /* ここに要求文を書く */
    }
}
```

The words inside `/* … */` are a placeholder meaning "write the requirement here".

::: info Naming elements
Start a name with a letter or `_`, and use only letters, digits and `_` (`BrightEnough`, `battery_2`). Put longer explanations in the requirement's text or in a note.
:::

## 3. Place part definitions

Place the light and its parts in the same way.

1. Press 「部品定義」 (Part definition) in the palette, click in the diagram, and name it `Light`.
2. Use 「部品定義」 again to place `Battery`, and then `Led`.

Three entries like `part def Light { }` are added to the text. A part definition is the type of a part, like a blueprint.

## 4. Give the light its parts

Now show that the light (Light) has a battery (Battery) and an LED (Led) as parts.

1. Click the Light box to select it. The operations for the selected element (the inspector) appear below the diagram.
2. Press 「関係を追加」 (Add relationship) in the inspector. It asks you to tap the element to connect to.
3. Click the Battery box. The inspector lists the relationships you can add between the two.
4. Press 「部品として持つ」 (Has as a part).

![Choosing the relationship from Light to Battery. "Has as a part" is available](/images/next/tutorial-4-parts.jpg)

A line is drawn from Light to Battery, and `part battery : Battery;` is written inside Light in the text. The part's name (`battery`) is made from the name of its type.
Give Light its Led in the same way.

You can also drag from the 「＋」 on the edge of the selected element to the other element. It offers the same relationships.

## 5. Show that the requirement is satisfied

Next, show that Light satisfies the requirement BrightEnough.
Select Light, press 「関係を追加」 (Add relationship), click BrightEnough, and press 「要求を満たす «satisfy»」 (Satisfies the requirement).

A dashed «satisfy» arrow is drawn in the diagram, and this line is added to the text. Newly written lines stay highlighted for a while.

```sysml
    satisfy BrightEnough by Light;
```

![The diagram has a «satisfy» line and lines to the parts, and a satisfy line was added to the text](/images/next/tutorial-5-satisfy.jpg)

Everything you do in the diagram becomes a change to the text. To undo, press the undo button at the top left (an arrow curving left, or Ctrl+Z).

::: tip Layout of the diagram
You can drag boxes around. Their positions are saved separately from the model, as the layout of the diagram (step 7). Press 「整列」 (Arrange) to lay the diagram out automatically.
:::

::: info Writing the text of a requirement
To replace the placeholder in the box, select the requirement and press 「要求の文章を編集」 (Edit the requirement text) in the inspector.
You can also change it in the text pane: replace the words inside `/* … */`, for example with `/* Lights up the road 10 m ahead at night */`, and the box changes too.
:::

## 6. See it in other diagrams

You can open the same model in other diagrams. Choose one from 「＋」 to the right of the diagram tabs.

- 「内部ブロック図」 (**Internal block diagram**) — Shows the parts battery and led inside Light (the tab reads 「内部ブロック図：Light」).
  Right-click battery, choose 「関係を追加…」 (Add relationship…), click led, and press 「信号・物理量を流す（flow）」 (Flow of a signal or quantity). An arrow is drawn from the battery to the LED, and `flow from battery to led;` is added to the text.
- 「トレーサビリティ」 (**Traceability**) — Shows the requirement BrightEnough and Light, which satisfies it.

![An internal block diagram. Inside Light, a flow arrow goes from battery to led](/images/next/tutorial-6-ibd.jpg)

See [Kinds of diagrams and how to open them](/en/next/diagrams/) for the full list.

## 7. Save

Press 「ファイル → 保存」 (File → Save, or Ctrl+S). As this is a new file, you choose where to save it.

1. A dialog asks for a folder. Choose one, and allow the browser to edit files in it.
2. In 「名前を付けて保存」 (Save as), enter a file name (for example `bicycle-light.sysml`) and press 「保存」 (Save).

![The Save as dialog, saving into the folder my-models](/images/next/tutorial-7-save.jpg)

The folder now has two files: the model, `bicycle-light.sysml`, and the layout of the diagrams, `bicycle-light.layout.json`.
The explorer shows the contents of the folder, and from now on Ctrl+S saves over the file.

![The saved file appears in the explorer](/images/next/tutorial-8-saved.jpg)

::: info In Safari and Firefox
These browsers cannot open folders, so saving means **downloading**. Two files are downloaded: the model (`.sysml`) and the layout (`.layout.json`).
To continue later, choose 「ファイル → ファイルを開く…」 (File → Open file…) and select both files together. The layout comes back too. → [Files and folders](/en/next/guide/files)
:::

## You can write it as text, too

Here is the model you just built, written as text. Typing it into the right pane gives the same diagram. (Part definitions placed in the diagram are written as `part def Battery {
}`, which means the same as the empty `part def Battery;`.)

```sysml
package BicycleLight {
    requirement def BrightEnough {
        doc /* Lights up the road 10 m ahead at night */
    }
    part def Light {
        part battery : Battery;
        part led : Led;
        flow from battery to led;
    }
    part def Battery;
    part def Led;
    satisfy BrightEnough by Light;
}
```

See [Writing in text, and moving between the two](/en/next/guide/text-and-diagram) for how to start from text, and [Introduction to SysML v2 text](/en/next/sysml/basics) for the basics of the syntax.

## What to read next

- [Writing in text, and moving between the two](/en/next/guide/text-and-diagram) — working in text only, and using diagram and text side by side
- [Finding your way around the screen](/en/next/guide/screen) — the parts of the screen, menus and keyboard
- [Working in diagrams, and exporting](/en/next/diagrams/editing) — which elements and relationships you can add in diagrams, and how to export
- [Kinds of diagrams and how to open them](/en/next/diagrams/) — the nine kinds of diagrams, and diagrams you create
