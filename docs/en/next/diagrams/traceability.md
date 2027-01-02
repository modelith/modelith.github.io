# Traceability and phases

The 「トレーサビリティ」 (Traceability) diagram shows the links from what stakeholders care about, through requirements and the parts that satisfy them, to verification. It is specific to Modelith. In SysML v2 it corresponds to a GeneralView.
If you divide elements into **phases** (stakeholder needs, system requirements, architecture and verification), you can filter by phase and find gaps in the links (trace gaps).

![Traceability of the coffee machine. From the top: stakeholder needs, system requirements, and the parts and verification for them](/images/next/diagram-traceability.jpg)

## What it shows

| Element | Box |
| --- | --- |
| Concern (`concern def`) | «concern def» |
| Requirement (`requirement def`, or a `requirement` directly under a package) | «requirement def» or «requirement», with the text of `doc` inside |
| Verification (`verification def`) | «verification def» |
| Analysis (`analysis def`) | «analysis def» |
| Elements that satisfy requirements | Part definitions and others linked by a satisfy relationship |

The boxes of requirements and verifications also have compartments for:

| Box | In the compartment | Example in text |
| --- | --- | --- |
| Requirement | The text of the requirement | `doc /* Ready to brew within 3 minutes */` |
| Requirement | The expression of a constraint to satisfy (`{ … }`) | `require constraint { heatUpTime <= 180 }` |
| Requirement | The expression of an assumption (`assume { … }`) | `assume constraint { roomTemperature >= 5 }` |
| Requirement and others | The expression of a constraint that must hold (`assert { … }`, or `assert not { … }` when negated) | `assert constraint { … }`, `assert not constraint { … }` |
| Verification, analysis | The description of its objective (`objective: …`) and expressions | `objective { doc /* … */ verify BrewTime; }` |

Usages of verifications and analyses written directly under a package (such as `verification quickCheck : BrewTimeTest;`) appear in the [All](/en/next/diagrams/all) diagram and in general diagrams you create. A `verify` inside a verification usage without a type also gets a line.

| Relationship | Line | Text |
| --- | --- | --- |
| Satisfies | Dashed «satisfy» arrow | `satisfy WaterTemperature by Machine;` |
| Verifies | Dashed «verify» arrow | `verification def T { objective { verify WaterTemperature; } }` |
| Addresses | Dashed «frame» arrow (requirement → concern) | `requirement def R { frame concern c : C; }` |
| Derived from | Dashed «derive» arrow (lower requirement → upper requirement) | `#derivation dependency from WaterTemperature to TastyCoffee;` |

## Working in the diagram

Place elements with 「関心事」 (Concern), 「要求」 (Requirement), 「検証」 (Verification), 「解析」 (Analysis) and 「部品定義」 (Part definition) in the palette.
Select an element and press 「関係を追加」 (Add relationship), or drag from the 「＋」 on its edge, then choose the other element. The choices depend on the pair.
Relationships with requirements can be drawn **from either end**. The direction of the arrow is the same whichever way you draw.

| Line from → to | Relationships you can choose |
| --- | --- |
| Part definition → requirement | 「要求を満たす «satisfy»」 (Satisfies the requirement) |
| Requirement → part definition | 「この部品で満たす «satisfy»」 (Satisfied by this part) |
| Verification → requirement | 「要求を検証する «verify»」 (Verifies the requirement) |
| Requirement → verification | 「この検証で確かめる «verify»」 (Checked by this verification) |
| Requirement → concern | 「関心事を扱う «frame»」 (Addresses the concern) |
| Concern → requirement | 「この要求で扱う «frame»」 (Addressed by this requirement) |
| Requirement → requirement | 「この要求から導出する «derive»」 (Derived from this requirement: the line runs from the lower to the upper one) or 「この要求へ展開する «derive»」 (Broken down into this requirement: from the upper to the lower one) |
| Definition → definition | 「〜として持つ」 (Has as …, for example "has as a requirement") |

You can also set phases and filter by them entirely in the diagram (see [Phases](#phases)).

## Writing it in text

To write the text of a requirement (`doc`), select it and press 「要求の文章を編集」 (Edit the requirement text) in the inspector. (Requirements placed in the diagram start with the placeholder 「ここに要求文を書く」, "write the requirement here". Replace it.) Writing it in text gives the same result.
Requirement numbers (short names such as `<'S1'>`), expressions of constraints and assumptions, and the objective of a verification **cannot be written in the diagram. Write them in text.**

```sysml
requirement def <'S1'> WaterTemperature {
    doc /* Keeps the water at 90 to 96 °C while brewing */
}
satisfy WaterTemperature by Machine;

requirement def <'S3'> HeatUpTime {
    doc /* Ready to brew within 3 minutes of switching on */
    attribute heatUpTime : Real;
    attribute roomTemperature : Real;
    assume constraint { roomTemperature >= 5 }     // assumption
    require constraint { heatUpTime <= 180 }       // constraint to satisfy
}
verification def HeatUpTest {
    objective {
        doc /* Measure the time from room temperature until it is ready to brew */
        verify HeatUpTime;
    }
}
```

## Phases

A phase marks which stage of the work an element belongs to. Modelith uses these four:

| Phase | Name on screen | Value in text |
| --- | --- | --- |
| Stakeholder needs | 「利用者要求」 | `StakeholderNeeds` |
| System requirements | 「システム要求」 | `SystemRequirements` |
| Architecture | 「方式設計」 | `Architecture` |
| Verification | 「検証」 | `Verification` |

### Start using phases

If the model has no phases yet, the sub bar above the diagram shows 「フェーズ管理を始める」 (Start using phases). Press it to add the definition of the phases to the first package, along with a comment in Japanese that explains it.

```sysml
    metadata def Phase { attribute stage : PhaseKind; }
    enum def PhaseKind { enum StakeholderNeeds; enum SystemRequirements; enum Architecture; enum Verification; }
```

### Assign phases to elements

- Select an element and choose a phase in the inspector.
- Right-click an element and choose one under 「フェーズ」 (Phase).
- Select several elements and set them all at once with 「フェーズをまとめて設定」 (Set phase for all).

`@Phase` is written inside the element. If you put it on a package, the elements inside inherit the phase (the inspector shows 「（継承）」, inherited).

```sysml
    requirement def <'S1'> WaterTemperature {
        @Phase { stage = PhaseKind::SystemRequirements; }
        doc /* Keeps the water at 90 to 96 °C while brewing */
    }
```

In the diagram, the phase's name is at the top right of the box.

### Filter by phase

Choose a phase in 「フェーズ」 (Phase) in the sub bar to show only its elements. Elements of other phases that are linked to them are shown faintly.
The number in parentheses is how many elements the phase has.

![Traceability filtered to system requirements. Linked elements are faint](/images/next/diagram-traceability-phase.jpg)

## Trace gaps

Modelith checks the links of requirements that have a phase. If there are gaps, the sub bar shows 「トレースの抜け N 件」 (N trace gaps), and a △ appears at the top right of each requirement with a gap. They are also listed in the problem list with △. If there are none, it says 「トレースの抜けなし」 (No trace gaps).

| Phase of the requirement | What counts as a gap |
| --- | --- |
| The top phase (stakeholder needs) | It is not broken down into any lower requirement (no derivation line reaches it) |
| Other phases | It has no upper requirement it was derived from, nothing that satisfies it, or no verification that checks it |

Hover over the △ to see what is missing.

### Find and fix gaps in the diagram

1. Press 「トレースの抜け N 件」 in the sub bar. The first requirement with a gap is selected and brought to the center of the diagram.
2. The inspector shows 「△ トレースの抜け 1 / N 件目」 (Trace gap 1 of N), what is missing and how to fix it.
3. Press 「関係を追加」 (Add relationship) and click the missing element (a part, a verification, or an upper or lower requirement). Only relationships that close the gap are offered. Press the one you want.
4. The gap disappears once the relationship is added. If the same requirement has another gap, the guide moves on to it. When this requirement has no more gaps, a message says so and how many are left. Press 「次の抜けへ」 (Next gap) to continue. When none are left, a message says that all trace gaps are resolved.

With two or more gaps, 「‹」 and 「›」 move to the previous and next one (after the last comes the first).
Pressing a △ row in the problem list also takes you to the element in the diagram and shows the guide.

![The guide for a gap in BrewTime. The box has a △ at its top right, and the inspector shows gap 1 of 2 and how to fix it](/images/next/trace-gap-guide.jpg)

For example, `BrewTime` in the coffee machine (a system requirement) has neither a part that satisfies it nor a verification, so it has two gaps.
The first says 「この要求を満たす部品がありません」 (no part satisfies this requirement). Press 「関係を追加」 and click Machine, and you can choose 「この部品で満たす «satisfy»」 (Satisfied by this part).

![Machine chosen after pressing Add relationship. "Satisfied by this part" is offered](/images/next/trace-gap-connect.jpg)

If the missing element is not in the diagram yet, for example because there is no verification at all, place it from the palette first and then press 「関係を追加」.

| What is missing | What to choose with 「関係を追加」 | Relationship offered |
| --- | --- | --- |
| 「この要求を満たす部品がありません」 (No part satisfies this requirement) | Part definition | 「この部品で満たす «satisfy»」 (Satisfied by this part) |
| 「この要求を確かめる検証がありません」 (No verification checks this requirement) | Verification | 「この検証で確かめる «verify»」 (Checked by this verification) |
| 「この要求の導出元になる上位の要求がありません」 (No upper requirement this one is derived from) | Upper requirement | 「この上位の要求から導出する «derive»」 (Derived from this upper requirement) |
| 「この要求は、どの下位の要求にも展開されていません」 (Not broken down into any lower requirement) | Lower requirement | 「この下位の要求へ展開する «derive»」 (Broken down into this lower requirement) |

::: info When viewing the text on a narrow screen
If you are on the 「テキスト」 (Text) tab on a phone or other narrow screen, pressing a △ row in the problem list goes to the line in the text.
:::

### Fix gaps in text

Press 「テキストで見る」 (Show in text) in the guide to go to the requirement's declaration. In the problem list, the gaps look like this (line 14: nothing satisfies the requirement, and no verification checks it):

```text
△ 14 行目：<'S2'> BrewTime：この要求を満たす要素がありません（satisfy）
△ 14 行目：<'S2'> BrewTime：この要求を確かめる検証がありません（verify）
```

You can fix them by writing the missing relationships in text.

```sysml
    satisfy BrewTime by Machine;

    verification def BrewTimeTest {
        @Phase { stage = PhaseKind::Verification; }
        objective { verify BrewTime; }
    }
```

::: tip Example model
The model in this diagram is <a href="/examples/en/coffee-machine.sysml" download>coffee-machine.sysml</a>.
:::
