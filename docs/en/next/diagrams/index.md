# Kinds of diagrams and how to open them

Modelith shows the same model in different diagrams, each for its own purpose.
In every diagram, you can **build the model by working in the diagram**, and a model written as text is drawn as it is. Working in the diagram changes the text, and changing the text changes the diagram.

Each diagram's page explains "Working in the diagram" and "Writing it in text" side by side. Where the diagram has no tool for something, such as actions in an activity diagram or states in a state machine diagram, the page says so and gives an example in text.

## List of diagrams

| Diagram | What you see | In SysML v2 |
| --- | --- | --- |
| [Traceability](/en/next/diagrams/traceability) 「トレーサビリティ」 | Links between concerns, requirements, verifications and the elements that satisfy requirements | A GeneralView |
| [Block definition diagram](/en/next/diagrams/block-definition) 「ブロック定義図」 | Part definitions, and relationships such as "has as a part" and specialization | A GeneralView |
| [Control loop](/en/next/diagrams/control-loop) 「制御ループ」 | Constraints, calculations, and parts linked by flows | A GeneralView (specific to Modelith) |
| [Internal block diagram](/en/next/diagrams/internal-block) 「内部ブロック図」 | The parts, ports and connections inside one part definition | InterconnectionView |
| [Behavior](/en/next/diagrams/behavior) 「振る舞い」 | A list of state definitions, action definitions and scenarios | A GeneralView |
| [Sequence diagram](/en/next/diagrams/sequence) 「シーケンス図」 | Messages between the parts in a scenario | SequenceView |
| [Activity diagram](/en/next/diagrams/activity) 「アクティビティ図」 | The flow inside an action definition | ActionFlowView |
| [State machine diagram](/en/next/diagrams/state-machine) 「状態遷移図」 | States and transitions inside a state definition | StateTransitionView |
| [All](/en/next/diagrams/all) 「すべて」 | Every element and relationship in the model | A GeneralView |
| [Diagrams you create](/en/next/diagrams/create-diagram) 「作成した図」 | Diagrams with just the elements you chose, made with 「新しい図を作成」 (a `view` in the text) | Depends on the kind of view |

The state machine diagram is the only one not in the ＋ menu. Open it from a state definition in the model tree.

## Open a diagram

### From the ＋ menu

Press 「＋」 to the right of the diagram tabs. The eight built-in diagrams are listed under 「自動で描く図」 (Drawn automatically), and your own under 「作成した図」 (Diagrams you created). Choosing one opens it in a new tab.
Hover over an item to see the name of the matching standard SysML v2 view.

![The ＋ menu](/images/next/plus-menu.jpg)

### From the model tree

Hover over a row in the model tree and press 「開く」 (Open). The diagram that suits the element opens (double-clicking the row, or 「〜で開く」 (Open in …) in the right-click menu, also works).

| Element | Diagram that opens |
| --- | --- |
| Part definition with parts | Internal block diagram |
| Part definition without parts, attribute definition | Block definition diagram |
| Requirement, concern, verification, analysis | Traceability |
| Constraint definition, calculation definition | Control loop |
| Action definition | Activity diagram |
| State definition | State machine diagram |
| Scenario (`occurrence def`) | Sequence diagram |
| Diagram you created (`view`) | That diagram |

## Tabs

Open diagrams are shown as tabs. A tab's name gives the kind of diagram and its subject.

| Tab name | Diagram |
| --- | --- |
| 「内部ブロック図：Vacuum」 | Internal block diagram of the part definition Vacuum |
| 「シーケンス図：StartFromApp」 | Sequence diagram of the scenario StartFromApp |
| 「アクティビティ図：CleanRoom」 | Activity diagram of the action definition CleanRoom |
| 「状態遷移図：VacuumStates」 | State machine diagram of the state definition VacuumStates |
| 「トレーサビリティ：システム要求」 | Traceability filtered to the phase 「システム要求」 (system requirements) |

The open tabs and the position of the view are remembered in this browser.

## What all diagrams have in common

- Selecting and moving elements, adding and deleting relationships, the right-click menu, arranging, line styles, the minimap, and exporting to images and draw.io files are described in [Working in diagrams, and exporting](/en/next/diagrams/editing). That page also lists what the diagram has no tool for.
- The examples in this manual are models of a robot vacuum (<a href="/examples/en/robot-vacuum.sysml" download>robot-vacuum.sysml</a>) and a coffee machine (<a href="/examples/en/coffee-machine.sysml" download>coffee-machine.sysml</a>). Download them and open them in Modelith to try things out. The screenshots use the same models with Japanese descriptions.
