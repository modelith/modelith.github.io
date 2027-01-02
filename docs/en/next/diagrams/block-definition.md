# Block definition diagram

The 「ブロック定義図」 (Block definition diagram) shows the types of parts (part definitions) and the relationships between them. It lays out what a system is made of, in levels from top to bottom.
It corresponds to the block definition diagram (bdd) of SysML v1. In SysML v2 it is a GeneralView.

![Block definition diagram of the robot vacuum. Vacuum has battery, motor and controller as parts](/images/next/diagram-block-definition.jpg)

## What it shows

| Element | Box |
| --- | --- |
| Part definition (`part def`) | A «part def» box. Attributes are rows inside it (such as `capacity = 3000`), and ports are small squares on its edges |
| Part directly under a package (`part`) | A «part» box |
| Attribute definition (`attribute def`) | An «attribute def» box |

Every definition's box shows its description (`doc`) in a compartment. If a definition has a constraint it must satisfy (`assert constraint`), the expression is shown as `assert { … }`.

| Relationship | Line | Example in text |
| --- | --- | --- |
| Has as a part | Solid line, with the part's name and multiplicity (such as `[4]`) at its end | `part def Vacuum { part battery : Battery; }` |
| Specializes (inherits from a definition) | Arrow with a hollow triangle | `part def RobotVacuum :> Vacuum;` |
| Subsets, redefines, references | Arrow with a hollow triangle (with a bar for redefinition and two dots for reference) | `:>`, `:>>`, `::>` |

Levels follow ownership: the definition of the whole is at the top, and its parts are below.

The [All](/en/next/diagrams/all) diagram and general diagrams you create also show:

| Item | Drawn as | Example in text |
| --- | --- | --- |
| Actions, items and states directly under a package | «action», «item» and «state» boxes | `action brew : Brew;`, `item water : Water;` |
| A representation in another language (`rep`) | A note with a folded corner, headed by «rep» and the language, with a dashed line to its owner | See below |

## Working in the diagram

- Place elements with 「部品定義」 (Part definition), 「属性定義」 (Attribute definition), 「ポート定義」 (Port definition) and 「アイテム定義」 (Item definition) in the palette. A name field appears when you place one.
- Select a part definition, press 「関係を追加」 (Add relationship) and choose another definition to add relationships such as 「部品として持つ」 (Has as a part). A line like `part battery : Battery;` is added to the text (the part's name is made from its type's name).
- You can also drag from the 「＋」 on the edge of the selected element to the other element.
- Select a line and press Delete, or right-click and choose 「関係を削除」 (Delete relationship), to remove it.
- Select a definition to edit its description (`doc`) and attributes in the inspector. Write the description with 「説明を編集」 (Edit description), and change attributes and their values with 「属性を追加」 (Add attribute), 「編集」 (Edit) and 「削除」 (Delete) under 「属性」 (Attributes). → [Inspector](/en/next/guide/screen#inspector)

## Writing it in text

These **cannot be added in the diagram. Write them in text.**

- Specialization, subsetting, redefinition and reference (`:>`, `:>>`, `::>`)
- The multiplicity of a part (`part wheels : Wheel[4];`)
- A representation in another language (`rep`)

Attributes and their values (`attribute capacity = 3000;`) can be written either in the inspector or in text. They appear as rows in the box.

```sysml
part def Battery {
    attribute capacity = 3000;
}
part def Vacuum {
    part battery : Battery;
    part wheels : Wheel[4];
}
part def RobotVacuum :> Vacuum;

part def Controller {
    doc /* Decides the cleaning steps */
    rep inOCL language "OCL" /* self.battery.capacity > 0 */
}
```

To change the direction of a port, or turn the end of a line into a port, see [Internal block diagram](/en/next/diagrams/internal-block#ports).
