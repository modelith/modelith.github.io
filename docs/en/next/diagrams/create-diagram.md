# Creating a new diagram

You can create a named diagram of the kind you choose. Keep the diagram you are viewing as it is, start from an empty diagram and add only what you want to see, or choose a block or an action definition to make an internal block diagram or activity diagram. You can add elements to general diagrams, and remove them, later.
The diagram is written into the text as a SysML v2 **view** (`view`), so it stays in the file with the model and can be shared with others.

## Create a diagram

1. Choose 「新しい図を作成…」 (Create a new diagram…) in the 「図」 (Diagram) menu. 「新しい図を作成」 in the sub bar and 「＋ 新しい図を作成…」 under 「図」 in the sidebar open the same dialog.
2. Enter a name and choose the kind of diagram.
3. Press 「作成」 (Create). For kinds that need a subject, the button is 「次へ」 (Next).

![The dialog for creating a new diagram, with a name entered](/images/next/new-diagram-dialog.jpg)

| Kind | What you get |
| --- | --- |
| 「今の図のまま」 (Keep the current diagram, followed by its name) | A diagram with the elements and layout of the one you are viewing. Available only while viewing an automatically drawn diagram (such as the block definition diagram) that has elements |
| 「一般の図（ブロック定義図・要求図）」 (General diagram: block definition or requirements) | An empty diagram. Add elements from the model tree and arrange them |
| 「内部ブロック図」 (Internal block diagram) | The parts inside a block, and how they are connected |
| 「アクティビティ図」 (Activity diagram) | The flow of an action definition |
| 「状態遷移図」 (State machine diagram) | The states and transitions of a state definition |
| 「シーケンス図」 (Sequence diagram) | The messages exchanged in a scenario |

The new diagram opens in a new tab and is listed under 「図」 (Diagrams) in the sidebar.

### Keep the current diagram

Choose 「今の図のまま」 while viewing an automatically drawn diagram to make a named diagram with the same elements and layout. A `view` like this is added to the text:

```sysml
view Overview : GeneralView {
    expose RobotVacuum::Battery;
    expose RobotVacuum::SuctionMotor;
    expose RobotVacuum::Controller;
    expose RobotVacuum::Vacuum;
    expose RobotVacuum::User;
    expose RobotVacuum::PhoneApp;
}
```

`expose` means "show this element in the diagram". Names with spaces or non-English characters are put in quotes (`'…'`). The layout at the time of creation is carried over.

![The new diagram is open, and a view has been added to the text](/images/next/created-diagram.jpg)

If you do this while viewing an internal block, sequence, activity or state machine diagram, you get a `view` of that kind that exposes the diagram's subject.

### Start from an empty diagram

Choosing 「一般の図（ブロック定義図・要求図）」 creates a diagram with no elements, and a message suggests adding some from the model tree. Add and arrange what you want to see as described in [Add and remove elements](#add-and-remove-elements).

### Choose a subject

If you choose an internal block, activity, state machine or sequence diagram and press 「次へ」 (Next), you are asked what to draw.

| Kind | Subject |
| --- | --- |
| Internal block diagram | A block (part definition) |
| Activity diagram | An action definition |
| State machine diagram | A state definition |
| Sequence diagram | A scenario |

- The candidates in the model are listed by name. Choose one and press 「作成」 (Create).
- To add a new subject to the model and draw that, choose the last item, such as 「新しいブロックを作る」 (Make a new block) or 「新しいアクション定義を作る」 (Make a new action definition), and press 「作って作成」 (Make it and create). You can rename it later. If the model has no candidates yet, this is the only item.

A `view` that exposes the chosen subject is added to the text (for an internal block diagram, `view Name : InterconnectionView { expose Vacuum; }`).

## Diagrams in the sidebar

The diagrams you created are listed under 「図」 (Diagrams) in the sidebar, with the name and kind of each. The one you are viewing is marked.

- **Open** — Press the row (or press Enter).
- **Rename** — Press 「名前」 (Name) on the row, right-click and choose 「名前を変更」 (Rename), or select the row and press F2. Enter the new name and press 「変更」 (Change). The name of the `view` in the text changes, and the layout and any open tab move to the new name.
- **Delete** — Press 「削除」 (Delete) on the row, right-click and choose 「削除」, or select the row and press Delete. Press 「削除」 in the dialog to remove the `view` from the text and close its tab. The elements shown in the diagram stay in the model.
- 「＋ 新しい図を作成…」 creates a new diagram.

With the keyboard, use the up and down arrow keys to move between rows.
You can also right-click a diagram's row in the model tree to rename or delete it.

## Open a diagram you created

- Press its row under 「図」 (Diagrams) in the sidebar.
- Choose it under 「作成した図」 (Diagrams you created) in the 「＋」 menu next to the tabs (the built-in ones are under 「自動で描く図」).
- Press 「開く」 (Open) on its row in the model tree.

While you view it, the sub bar shows its name and kind.

## Add and remove elements

You can change which elements appear in a diagram that is a general view. These are the ones created as a general diagram, or with 「今の図のまま」 from the block definition, traceability, All and similar diagrams.

- **Add** — Place an element from the palette to add it to both the model and this diagram. To show an existing element, drag it from the model tree into the diagram, or press 「追加」 (Add) on its row (「この図に入れる」 in the right-click menu).
- **Remove** — Right-click an element and choose 「この図から外す」 (Remove from this diagram). It stays in the model. To delete it from the model, choose 「モデルから削除」 (Delete from the model).

In the text, `expose` lines are added and removed.

## Writing it in text

You can also write a `view` yourself. It becomes one of the diagrams you created and opens from 「作成した図」 in the ＋ menu.
Filtering by kind (`filter`), choosing how to draw (`render`) and showing packages as frames **cannot be done in the diagram. Write them in text.**

```sysml
// Show every element in the package
view AllParts : GeneralView {
    expose RobotVacuum::*;
}

// Filter by kind (part and port definitions only)
view PartsAndPorts : GeneralView {
    expose RobotVacuum::*;
    filter @SysML::PartDefinition or @SysML::PortDefinition;
}

// Internal block diagram
view VacuumInside : InterconnectionView {
    expose Vacuum;
}
```

| Syntax | Meaning |
| --- | --- |
| `view Name : Kind { … }` | A diagram. The kind is one of the standard views below. Without a kind, it is a general view |
| `expose A;` | Show element A. `P::*` means the elements in package P, and `P::**` includes everything nested inside |
| `filter condition;` | Narrow down what is shown. Combine kinds such as `@SysML::PartDefinition` with `and`, `or`, `xor`, `not`, parentheses, `istype` and `hastype` |
| `render asTreeDiagram;` | Choose how to draw (`asTreeDiagram` is a diagram of nodes and lines, `asInterconnectionDiagram` an internal block diagram) |

| Standard view | Name on screen | Drawn as |
| --- | --- | --- |
| `GeneralView` | 「一般ビュー」 (General view) | A diagram of nodes and lines |
| `InterconnectionView` | 「内部ブロック図」 (Internal block diagram) | The inside of the exposed part definition |
| `ActionFlowView` | 「アクティビティ図」 (Activity diagram) | The flow of the exposed action definition |
| `StateTransitionView` | 「状態遷移図」 (State machine diagram) | The states and transitions of the exposed state definition |
| `SequenceView` | 「シーケンス図」 (Sequence diagram) | The exposed scenario |

`GeometryView`, `GridView` and `BrowserView` have no drawing of their own yet. They are drawn as nodes and lines instead (the problem list says so).

### Show a package as a frame

If you `expose` a package itself, it is drawn as a named frame in the shape of a folder, with its elements inside. A package inside a package becomes a frame inside a frame.

```sysml
package Home {
    package Drive {
        part def Motor;
        part def Wheel;
    }
    part def Body;

    view Layout : GeneralView {
        expose Home::Drive;
        expose Home::Body;
    }
}
```

## Show elements from other files

With a folder open, you can also `expose` elements from other files in it ([Multiple files](/en/next/guide/files#multiple-files)).
Write top-level elements of other files by name. For elements inside a package, use a name you imported with `import` or a name like `Parts::Wheel`.
Elements from other files appear in the diagram with a tag showing the file name.

The model tree lists only the elements of the file you are viewing, so write the `expose` in text to add an element from another file.

```sysml
package Bicycle {
    import Parts::*;
    part def Bike {
        part front : Wheel;
    }
    view Overview : GeneralView {
        expose Bike;
        expose Wheel;    // Parts::Wheel in parts.sysml
    }
}
```

## Limitations

- A `filter` that compares metadata values (such as `level > 1`) cannot be used (planned for a later version).
- Aliases (`alias`) written in other files cannot be used in `expose`.
