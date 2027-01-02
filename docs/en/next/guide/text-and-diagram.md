# Writing in text, and moving between the two

You can build a model with diagrams only, with text only, or by moving between the two. Every way gives you the same SysML v2 text file.
[Your first diagram](/en/next/guide/getting-started) showed how to work with diagrams only. This page shows how to write text, and how to move between diagram and text.

## Writing in text only

If you know SysML v2 syntax, you can write directly in the text pane on the right. When you stop typing, the diagram, the model tree and the problem list are updated.

1. Open an empty file with 「ファイル → 新しいファイル」 (File → New file).
2. Enter the following in the text pane on the right. You can copy and paste it, or download it as <a href="/examples/en/bicycle-light.sysml" download>bicycle-light.sysml</a>.

```sysml
package BicycleLight {
    requirement def BrightEnough {
        doc /* Lights up the road 10 m ahead at night */
    }

    part def Light {
        part battery : Battery;
        part led : Led;
        part button : Switch;
        flow from battery to led;
    }
    part def Battery {
        attribute voltage = 3.7;
    }
    part def Led;
    part def Switch;

    satisfy BrightEnough by Light;
}
```

The 「すべて」 (All) diagram shows the requirement, the part definitions and the lines between them. This is what you wrote:

| Text | Meaning | In the diagram |
| --- | --- | --- |
| `package BicycleLight { … }` | A package, the container for the elements of a model | Not shown (it is at the top of the model tree) |
| `requirement def BrightEnough` | A requirement. Its text goes in `doc` | A «requirement def» box |
| `part def Light { … }` | A part definition: the type of the part "light" | A «part def» box |
| `part battery : Battery;` | A part of the light, named `battery`, of type `Battery` | A line from Light to Battery, labeled `battery` |
| `flow from battery to led;` | A flow from the battery to the LED | An arrow in the internal block diagram |
| `attribute voltage = 3.7;` | An attribute (a value) | A row in the Battery box |
| `satisfy BrightEnough by Light;` | Light satisfies the requirement BrightEnough | A dashed «satisfy» arrow |

![Writing the text makes the requirement and part definitions appear in the diagram](/images/next/text-1-written.jpg)

::: tip Looking up words
Hover over a word such as `requirement def` or `part` to see what it means in a tooltip. The meaning of the word at the cursor is also shown in the line below the text (explanations are in Japanese). → [Word help](/en/next/guide/screen#word-help)
:::

If you make a mistake, the [problem list](/en/next/guide/screen#problem-list) below the text shows the line number and the reason. Press an entry to go to that line.

Common syntax is covered in [Introduction to SysML v2 text](/en/next/sysml/basics), and what Modelith can read is listed in [Supported syntax](/en/next/sysml/support).

## Moving between diagram and text

The diagram and the text always show the same model. A change in one appears in the other right away, so you can use whichever suits you.

### Add in the diagram, and the text changes

Let's add a verification for the requirement to the model above, using the diagram.

1. Open 「トレーサビリティ」 (Traceability) from 「＋」 next to the diagram tabs, press 「検証」 (Verification) in the palette, and click in the diagram. Name it `BrightnessTest`.
2. Select BrightnessTest, press 「関係を追加」 (Add relationship), click BrightEnough, and press 「要求を検証する «verify»」 (Verifies the requirement).

The following is added to the text. Newly written lines stay highlighted for a while.

```sysml
    verification def BrightnessTest {
        objective { verify BrightEnough; }
    }
```

![Adding a verification in the diagram writes a verification def and a verify line into the text](/images/next/text-2-from-diagram.jpg)

### Fix the text, and the diagram changes

Change `attribute voltage = 3.7;` to `attribute voltage = 3.0;` in the text, and the value in the Battery box changes too.
Delete the line `satisfy BrightEnough by Light;`, and the «satisfy» line disappears from the diagram.

### When to use which

- Placing elements, renaming them, adding and removing relationships, and creating new diagrams all work in both. When you do it in the diagram, correct text is written for you, even if you do not remember the syntax.
- **Write in text what the diagram has no tool for**, such as what triggers a transition or the expression of a constraint. The "Writing it in text" section of each diagram's page lists what you can do in the diagram and what only text can do. → [Kinds of diagrams and how to open them](/en/next/diagrams/)
- To rename something, use 「名前を変更」 (Rename) in the diagram. It changes every place that uses the name. With a folder open, it also changes the other files in the folder that use the name (those files are opened as unsaved, so you can check them before saving).

::: tip Working in diagrams only
Even then, keeping the text visible lets you see what each operation wrote. To give the diagram more room, hide the text pane with 「表示 → テキスト」 (View → Text).
:::

## What to read next

- [Finding your way around the screen](/en/next/guide/screen) — the parts of the screen, menus and keyboard
- [Working in diagrams, and exporting](/en/next/diagrams/editing) — which elements and relationships you can add in diagrams, and how to export
- [Introduction to SysML v2 text](/en/next/sysml/basics) — common syntax and how it looks in Modelith
