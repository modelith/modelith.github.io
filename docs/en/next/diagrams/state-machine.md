# State machine diagram

The 「状態遷移図」 (State machine diagram) draws the **states** inside a state definition and the **transitions** between them. In SysML v2 it is a StateTransitionView.

![State machine diagram of the robot vacuum: idle → cleaning → charging → idle](/images/next/diagram-state-machine.jpg)

## Open it

This diagram is not in the ＋ menu. Open it in one of these ways:

- **From the model tree** — Press 「開く」 (Open) on a state definition's row (or right-click and choose 「状態遷移図で開く」, Open in a state machine diagram). The tab reads like 「状態遷移図：VacuumStates」. Switch to another state definition with 「状態定義」 (State definition) in the sub bar.
- **From a diagram you created** — While viewing a state machine diagram, press 「新しい図を作成」 (Create a new diagram). It is then always available from 「作成した図」 (Diagrams you created) in the ＋ menu ([Creating a new diagram](/en/next/diagrams/create-diagram)). To do the same in text, write a `view` like this:

```sysml
view VacuumStateView : StateTransitionView {
    expose VacuumStates;
}
```

## What it shows

| Symbol | Meaning | Example in text |
| --- | --- | --- |
| Rounded box | State | `state idle;` |
| Compartment in a state | What happens on entering, while in, and on leaving the state (as `entry / startBrush`) | `entry action startBrush;`, `do …`, `exit action stopBrush;` |
| State inside a state | Nested states | `state on { state low; state high; }` |
| Areas divided by a dashed line | Parallel states | `state def S parallel { … }`, `state s parallel { … }` |
| Arrow from a filled circle | The first transition | `entry; then idle;` |
| Filled circle inside a circle | End | `… then done;` |
| Arrow labeled `trigger [condition] / action` | Transition | `transition first idle accept StartCommand if charged do beep then cleaning;` |

## Working in the diagram

- Draw a line between two states (select a state and press 「遷移を追加」 (Add transition), or drag from the 「＋」 on its edge) and choose 「この状態から遷移する（transition）」 (Transition from this state). `transition first a then b;` is added to the text.
- Select a transition and delete it to remove its statement.
- Select a state to use 「名前を変更」 (Rename) and 「削除」 (Delete). Deleting a state also deletes the transitions connected to it.
- States without a name cannot be linked by transitions in the diagram.

## Writing it in text

States, the trigger (`accept`), condition (`if`) and action (`do`) of a transition, and what happens on entering and leaving a state **cannot be written in the diagram. Write them in text** (the palette has no element tools here).
The diagram above is drawn from the text below. The state definition itself can be placed from the palette in diagrams such as [Behavior](/en/next/diagrams/behavior).

```sysml
state def VacuumStates {
    entry; then idle;
    state idle;
    state cleaning {
        entry action startBrush;
        exit action stopBrush;
    }
    state charging;
    transition first idle accept StartCommand then cleaning;
    transition first cleaning accept LowBattery then charging;
    transition first charging accept Charged then idle;
}
```

To add a trigger to a transition you drew in the diagram, change `transition first idle then cleaning;` to `transition first idle accept StartCommand then cleaning;`.

Among the states, transitions can also be written in a short form (they start from the state just before them).

```sysml
state idle;
    accept StartCommand then cleaning;
```

## Limitations

- If a `view` lists several state definitions, only the first is drawn.
- Transitions inside a state usage (`exhibit state s { … }`) are not drawn.
- The contents of a transition's action, and layouts that avoid crossing lines, are not supported.

::: tip Example model
The model in this diagram is <a href="/examples/en/robot-vacuum.sysml" download>robot-vacuum.sysml</a>.
:::
