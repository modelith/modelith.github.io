# Sequence diagram

The 「シーケンス図」 (Sequence diagram) shows the messages exchanged between parts in a scenario (`occurrence def`), from top to bottom in order of time. In SysML v2 it is a SequenceView.

![Sequence diagram of the robot vacuum: tapStart from user to app, and sendStart from app to vacuum](/images/next/diagram-sequence.jpg)

## Choose the subject

Choose which scenario to draw with 「シナリオ」 (Scenario) in the sub bar. You can also press 「開く」 (Open) on a scenario in the model tree. The tab reads like 「シーケンス図：StartFromApp」.

## What it shows

| Element or relationship | Drawn as | Example in text |
| --- | --- | --- |
| Lifeline | A part in the scenario: a «part» box with a dashed line running down | `part app : PhoneApp;` |
| Message | An arrow between lifelines, with its number, name and type | `message sendStart of StartCommand from app to vacuum;` |
| Event | A hollow circle on a lifeline, tagged `.name` | `part user : User { event occurrence press; }` |
| Order of events | A dashed arrow between events on different lifelines | `first user.press then app.received;` |

- Messages are listed from the top in the order they are written. If you write an order (`first … then`), it is followed.
- If the end of a message names an event, like `user.press`, the message attaches to that event on the lifeline.
- Circular orders and missing targets are reported in the problem list.
- In the model tree, messages are listed with numbers under the scenario.

## Working in the diagram

You can add scenarios, lifelines and messages entirely in the diagram, without writing text.

- **Scenario** — Create one with 「シナリオ」 (Scenario) in the palette.
- **Lifeline** — Choose a part definition with 「ライフラインを追加…」 (Add a lifeline…) in the palette. A part of that type is added as a lifeline.
- **Message** — Drag sideways from one lifeline and release on another.
- Select a message to use 「上へ」 (Up) and 「下へ」 (Down) to change the order, 「名前・型を編集」 (Edit name and type) and 「削除」 (Delete) in the inspector. The type is chosen from the model's item definitions.
- Lines for the order of events can be selected and deleted.

## Writing it in text

Events, their order, and events at the ends of messages **cannot be added in the diagram. Write them in text.**

```sysml
occurrence def StartFromApp {
    part user : User { event occurrence press; }
    part app : PhoneApp { event occurrence received; }
    part vacuum : Vacuum;
    first user.press then app.received;
    message sendStart of StartCommand from app to vacuum;
}
```

## Limitations

- Frames for branches and loops (like `alt` and `loop`) are not drawn.
- Nested sequence diagrams and ports at the head of a lifeline are not drawn.

::: tip Example model
The model in this diagram is <a href="/examples/en/robot-vacuum.sysml" download>robot-vacuum.sysml</a>.
:::
