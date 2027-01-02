# Activity diagram

The 「アクティビティ図」 (Activity diagram) draws the **flow** inside an action definition: which action comes after which. In SysML v2 it is an ActionFlowView.

![The robot vacuum's cleaning flow: start → leaveDock → sweep → the decision checkBattery → goHome → end](/images/next/diagram-activity.jpg)

## Open it

- Choose 「アクティビティ図」 in the ＋ menu, then choose the subject with 「アクション定義」 (Action definition) in the sub bar.
- Or press 「開く」 (Open) on an action definition in the model tree (「アクティビティ図で開く」 in the right-click menu). The tab reads like 「アクティビティ図：CleanRoom」.

It opens at a size where the text is readable. To see all of it, press the icon with four corners (fit to screen) at the top right of the diagram.

## What it shows

| Symbol | Meaning | Example in text |
| --- | --- | --- |
| Filled circle | Start | `first start;` |
| Filled circle inside a circle | End | `then done;`, `first goHome then done;` |
| Rounded box | Action | `action sweep;`, `then action sweep;` |
| Solid arrow | Succession (runs after this) | `first a then b;`, `then b;` |
| Arrow labels `[condition]` and `[else]` | Conditional succession | `if batteryLow then goHome;`, `else sweep;` |
| Diamond | Decision, merge | `decide d;`, `merge m;` |
| Thick bar | Fork, join (parallel) | `fork f;`, `join j;` |
| Pentagon pointing right | Send | `send StartCommand to vacuum;` |
| Pentagon notched on the left | Accept | `accept cmd : StartCommand;` |
| «assign» and «terminate» boxes | Assignment, termination | `assign count := count + 1;`, `terminate;` |
| «if», «while» and «for» boxes | Conditional, loop, loop over elements (showing the condition and the names of the actions inside) | `if lowBattery { action beep; }` |
| Dashed arrow with an item label | Succession flow | `succession flow …` |
| Small squares on the edge of an action | Parameters of the action (inputs and outputs) | `action grind { in beans : Beans; out powder : Powder; }` |
| Small squares on the frame | Parameters of the action definition itself (inputs on the left, outputs on the right, both directions at the bottom) | `action def MakeCoffee { in beans : Beans; }` |
| Solid arrow between parameters | Flow (passes things or data from one parameter to another) | `flow from grind.powder to brew.powder;` |
| Action with elements and lines inside | An action with a flow written inside it | `action sweep { first start; then action forward; … }` |
| Dashed box headed «performer» and a part's name | Swimlane: the actions that part is responsible for | `part drive { perform clean.leaveDock; }` |

Actions are laid out from the top, following successions and flows. With swimlanes, they are placed in a column for each responsible part.

## Working in the diagram

- Draw a line between two elements (select one and press 「順序の線を追加」 (Add succession line), or drag from the 「＋」 on its edge) and choose 「この後に実行する（順序 succession）」 (Runs after this). `first a then b;` is added to the text.
- Select a line and delete it to remove that succession.
- Select an action to use 「名前を変更」 (Rename) and 「削除」 (Delete). Deleting an action also deletes the successions and flows connected to it. The actions before and after it are not joined automatically. To join them, add a succession line from one to the other.
- Elements without a name cannot be linked in the diagram.
- Flow lines between parameters can also be selected and deleted.
- Elements inside an action with its own flow can be selected, renamed and deleted too. Succession lines drawn in the diagram can only join elements within the same action.

## Writing it in text

Actions, starts, ends, decisions and other elements **cannot be added in the diagram. Write them in text** (the palette has no element tools here).
The diagram above is drawn from the text below. The action definition itself can be placed from the palette in diagrams such as [Behavior](/en/next/diagrams/behavior).

```sysml
action def CleanRoom {
    first start;
    then action leaveDock;
    then action sweep;
    then decide checkBattery;
        if batteryLow then goHome;
        else sweep;
    action goHome;
    first goHome then done;
}
```

### Parameters and flows

An action's parameters (`in`, `out`, `inout`) are drawn on its edge. Those of the action definition itself are drawn on the frame.
Flows between parameters (`flow`) are solid arrows. Change the direction or declaration of a parameter in text.

```sysml
action def MakeCoffee {
    in beans : Beans;
    out coffee : Coffee;
    action grind { in beans : Beans; out powder : Powder; }
    action brew { in powder : Powder; out coffee : Coffee; }
    flow from beans to grind.beans;
    flow from grind.powder to brew.powder;
    flow from brew.coffee to coffee;
}
```

### Swimlanes

Write `perform usage.action;` in the body of a part to make that part responsible for the action. The diagram is then divided into a lane for each part.
The usage is an action whose type is the action definition (`clean` in the example below).

```sysml
action clean : CleanRoom;
part robot {
    perform clean;
    part drive {
        perform clean.leaveDock;
        perform clean.goHome;
    }
    part brush {
        perform clean.sweep;
    }
}
```

In this example, the activity diagram of `CleanRoom` gets two lanes: «performer» `robot.drive` and «performer» `robot.brush`.

::: tip How `then` works
`then b;` continues from **the element written just before it**. Writing `first start;`, `then action a;` and `then action b;` gives start → a → b.
:::

::: tip Example model
The model in this diagram is <a href="/examples/en/robot-vacuum.sysml" download>robot-vacuum.sysml</a>.
:::
