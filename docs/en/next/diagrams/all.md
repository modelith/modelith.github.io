# All

The 「すべて」 (All) diagram draws every element and relationship of the model in one place. Use it when you start a new model or want to see the whole thing.
In SysML v2, it corresponds to a GeneralView.

![The All diagram of the robot vacuum](/images/next/diagram-all.jpg)

## What it shows

Every element and relationship from the other diagrams appears here too. These are mainly seen in this diagram (and in general diagrams you create):

| Element or relationship | Drawn as | Example in text |
| --- | --- | --- |
| Depends on | Dashed line with an open arrowhead | `dependency Controller to Battery;` |
| Allocated to | Dashed «allocate» line with an open arrowhead | `allocate CleanRoom to Vacuum;` |
| Note | A box with a folded corner, and a dashed line to its element | `comment c about Battery /* Make it replaceable */` |
| Port definitions, item definitions, enumeration definitions and so on | Boxes such as «port def» | `port def PowerPort;` |

Select a note to see its text and the element it is attached to in the inspector. Notes can be deleted in the diagram.

## Working in the diagram

- The palette has part definition, requirement, constraint definition, concern, verification, analysis, state definition, action definition, attribute definition, port definition and item definition. Press one, then click in the diagram to place it. You can also right-click an empty spot and choose 「ここに要素を追加」 (Add an element here).
- Select an element and press 「関係を追加」 (Add relationship), or drag from the 「＋」 on its edge, then choose the other element. You can add relationships such as 「部品として持つ」 (Has as a part) and 「要求を満たす «satisfy»」 (Satisfies the requirement). See [Working in diagrams, and exporting](/en/next/diagrams/editing#adding-changing-and-deleting-elements-and-relationships) for the full list.
- You can place any kind of element here, which is handy when you start a new model with diagrams only ([Your first diagram](/en/next/guide/getting-started) uses this diagram).

## Writing it in text

Every element and relationship can be written as text, as in the table above. Dependencies, allocations and notes **cannot be added in the diagram. Write them in text.** They are then drawn, and you can select and delete them in the diagram.

```sysml
dependency Controller to Battery;
allocate CleanRoom to Vacuum;
comment c about Battery /* Make it replaceable */
```

With many elements, this diagram gets hard to read. Use 「新しい図を作成」 (Create a new diagram) to make one with just the elements you want to see ([Creating a new diagram](/en/next/diagrams/create-diagram)).
