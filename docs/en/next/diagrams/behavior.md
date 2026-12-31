# Behavior

The 「振る舞い」 (Behavior) diagram lists the behaviors in the model: state definitions, action definitions and scenarios. Their contents are written as text inside the boxes.
To see flows and transitions as lines, use the [activity diagram](/en/next/diagrams/activity), the [state machine diagram](/en/next/diagrams/state-machine) or the [sequence diagram](/en/next/diagrams/sequence).
In SysML v2, it corresponds to a GeneralView.

![Behavior of the robot vacuum: the steps of CleanRoom, the states and transitions of VacuumStates, and StartFromApp](/images/next/diagram-behavior.jpg)

## What it shows

| Element | Inside the box |
| --- | --- |
| Action definition (`action def`) | Its actions as numbered steps (such as `1. leaveDock`) |
| State definition (`state def`) | Its states, and its transitions in the form "from → to [trigger]" |
| Scenario (`occurrence def`) | Its name |
| Elements that have these | Elements that have a behavior as a part are shown too, joined with solid lines |

## Working in the diagram

- Place elements with 「状態定義」 (State definition), 「アクション定義」 (Action definition) and 「シナリオ」 (Scenario) in the palette. You can also rename and delete them in the diagram.
- The contents of a scenario (lifelines and messages) can be added entirely in the [sequence diagram](/en/next/diagrams/sequence#working-in-the-diagram).
- Open a behavior from the model tree to go to its own diagram (activity, state machine or sequence).

## Writing it in text

Actions inside an action definition and states inside a state definition **cannot be added in the diagram. Write them in text.** See [Activity diagram](/en/next/diagrams/activity#writing-it-in-text) and [State machine diagram](/en/next/diagrams/state-machine#writing-it-in-text) for how.

```sysml
action def CleanRoom {
    first start;
    then action leaveDock;
    then action sweep;
}
state def VacuumStates {
    entry; then idle;
    state idle;
    state cleaning;
}
```

::: tip Example model
The model in this diagram is <a href="/examples/en/robot-vacuum.sysml" download>robot-vacuum.sysml</a>.
:::
