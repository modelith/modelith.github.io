# Control loop

The 「制御ループ」 (Control loop) diagram shows constraints and calculations, and the flows between the parts involved. Use it to check a chain of control such as sensor → controller → heater.
It is specific to Modelith. In SysML v2 it corresponds to a GeneralView (no standard view matches it).

![Control loop of the coffee machine: the flow between temperature sensor, controller and heater, with a calculation and a constraint](/images/next/diagram-control-loop.jpg)

## What it shows

| Element or relationship | Drawn as | Example in text |
| --- | --- | --- |
| Constraint definition (`constraint def`) | A «constraint def» box with the expression inside | `constraint def TemperatureRange { attribute t : Real; t >= 90 and t <= 96 }` |
| Calculation definition (`calc def`) | A «calc def» box | `calc def HeaterPower { … }` |
| Types of parts linked by flows | «part def» boxes and flow arrows | `part def Machine { part sensor : TempSensor; part controller : TempController; flow from sensor to controller; }` |
| Has as a part | A solid line with the name | `part def TempController { calc power : HeaterPower; }` |

When a part definition contains a flow between two of its parts, such as `flow from sensor to controller;`, a flow arrow is drawn between the types of those parts (`TempSensor` and `TempController`).

Expressions are shown as text and are not calculated (calculation is planned for a later version; see the [roadmap](/en/roadmap)).

## Working in the diagram

- Place elements with 「部品定義」 (Part definition) and 「制約定義」 (Constraint definition) in the palette.
- If some part definition has both of two part definitions as parts, you can link those two with 「信号・物理量を流す（flow）」 (Flow of a signal or quantity) under 「関係を追加」 (Add relationship). A line like `flow from sensor to controller;` is added to the text.

## Writing it in text

The expression of a constraint and the contents of a calculation definition (`calc def`) **cannot be written in the diagram. Write them in text.** Calculation definitions are not in the palette either.

```sysml
constraint def TemperatureRange {
    attribute t : Real;
    t >= 90 and t <= 96
}
calc def HeaterPower { … }
```

::: tip Example model
The model in this diagram is <a href="/examples/en/coffee-machine.sysml" download>coffee-machine.sysml</a>.
:::
