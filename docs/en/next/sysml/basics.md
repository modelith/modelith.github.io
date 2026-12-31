# Introduction to SysML v2 text

This page introduces common SysML v2 syntax with small examples, and shows how each looks in Modelith.
You can paste the examples straight into Modelith's text pane to try them.

::: tip You can look up words on screen, too
In Modelith's text pane, hover over a keyword to see what it means (double-tap on a phone). The explanations are in Japanese for now. → [Word help](/en/next/guide/screen#word-help)
:::

## The basic form

- A declaration has the form `keyword name`. End it with `;`, or write its contents in `{ … }`.
- Upper and lower case are different. Use letters, digits and `_` in names. Put names with spaces or other characters in quotes (`'Fuel Tank'`).
- Text from `//` to the end of the line, and text inside `/* … */`, is a comment.

| Common symbol | Meaning |
| --- | --- |
| `a : T` | a has type T |
| `A :> B` | A specializes B (inherits from it) |
| `[4]`, `[0..*]` | Multiplicity (how many there are) |
| `x = 3.7` | A value |
| `a.p` | Port p of part a (`.` follows elements inward) |
| `P::A` | A inside package P |

## Packages

```sysml
package Garden {
    package Sensors {
        part def MoistureSensor;
    }
    part def Sprinkler;
}
```

A **package** (`package`) is a container for the elements of a model. Packages can be nested.
Usually a file has one outermost package, with the elements written inside it.

**In Modelith** — Packages are at the top of the model tree. They do not show in diagrams, except as frames in [diagrams you create](/en/next/diagrams/create-diagram#show-a-package-as-a-frame).
If you place an element from the diagram in a file without a package, Modelith asks you to create one.

## Part definitions and parts

```sysml
package Bicycle {
    part def Bike {
        part frontWheel : Wheel;
        part rearWheel : Wheel;
        part light : Light;
    }
    part def Wheel;
    part def Light;
}
```

- A **part definition** (`part def`) is the **type** of a part. It defines what a bike is.
- A **part** (`part`) is a concrete part that uses a type. `part frontWheel : Wheel;` means "has a part named frontWheel, of type Wheel".

**In Modelith** — The [block definition diagram](/en/next/diagrams/block-definition) shows «part def» boxes, with lines labeled `frontWheel` and so on for the parts they have.
For a part definition with parts, the [internal block diagram](/en/next/diagrams/internal-block) shows what is inside.

### Multiplicity and specialization

```sysml
package Vehicles {
    part def Vehicle;
    part def Wheel;
    part def Car :> Vehicle {
        part wheels : Wheel[4];
    }
}
```

- `[4]` is the multiplicity: the number of parts. You can also write `[0..1]` (zero or one) or `[1..*]` (one or more).
- `Car :> Vehicle` means that Car **specializes** Vehicle: it inherits what Vehicle has. You can also write `specializes`.

**In Modelith** — Multiplicity appears at the end of the line and in the box. Specialization is an arrow with a hollow triangle.

## Attributes

```sysml
package Kettle {
    attribute def Volume;
    part def Kettle {
        attribute capacity = 1.0;
        attribute maxTemperature default 100;
        attribute volume : Volume;
    }
}
```

- An **attribute** (`attribute`) is a value or property of a part. Write its value with `=` or a default value with `default`.
- An **attribute definition** (`attribute def`) is the type of an attribute.

**In Modelith** — Attributes are rows such as `capacity = 1.0` in the part definition's box. Values are shown as written and are not calculated (units such as `[kg]` are kept as text, too).

## Ports and connections

```sysml
package Lamp {
    port def PowerPort;

    part def Battery {
        port powerOut : PowerPort;
    }
    part def Bulb {
        port powerIn : ~PowerPort;
    }
    part def Lamp {
        part battery : Battery;
        part bulb : Bulb;
        connect battery.powerOut to bulb.powerIn;
    }
}
```

- A **port** (`port`) is where things enter and leave a part. Its type is a **port definition** (`port def`). `~` makes a port with the opposite direction (a conjugated port).
- A **connection** (`connect a.p to b.q;`) joins the ports of parts. There are also forms with `connection` and `interface`.

**In Modelith** — The [internal block diagram](/en/next/diagrams/internal-block) shows ports as small squares on the edges of parts, with lines between them.

### Flows

```sysml
package Watering {
    item def Water;
    part def Tank;
    part def Pump;
    part def System {
        part tank : Tank;
        part pump : Pump;
        flow of Water from tank to pump;
    }
}
```

A **flow** (`flow`) shows that something, such as a material or a signal, flows between parts. `of Water` says what flows (an item).

**In Modelith** — Flows are arrows in the internal block diagram. In the [control loop](/en/next/diagrams/control-loop) diagram, they are arrows between the types of the parts.

## Requirements, satisfaction and verification

```sysml
package Toaster {
    concern def EasyToUse {
        doc /* I want to use it without thinking on a busy morning */
    }
    requirement def <'R1'> ToastTime {
        doc /* Toasts bread within 2 minutes */
        frame concern easy : EasyToUse;
    }
    part def Toaster;
    satisfy ToastTime by Toaster;

    verification def ToastTimeTest {
        objective { verify ToastTime; }
    }
}
```

| Syntax | Meaning |
| --- | --- |
| `concern def` | A concern: something users or other stakeholders care about |
| `requirement def` | A requirement: a condition to satisfy. Its text goes in `doc /* … */` |
| `<'R1'>` | A short name (used for requirement numbers and so on) |
| `frame concern c : C;` | This requirement addresses concern C |
| `satisfy R by A;` | Element A satisfies requirement R |
| `verification def` with `verify R;` | A verification that checks requirement R |
| `#derivation dependency from A to B;` | Requirement A was derived from requirement B |

**In Modelith** — The [traceability](/en/next/diagrams/traceability) diagram shows these as dashed arrows labeled «satisfy», «verify», «frame» and «derive».
If you assign phases, gaps in the links are reported in the problem list.

## Actions and their order

```sysml
package CoffeeMaker {
    action def MakeCoffee {
        first start;
        then action grindBeans;
        then action heatWater;
        then action brew;
        then done;
    }
}
```

- An **action definition** (`action def`) is a procedure or process. Write its **actions** (`action`) inside.
- A **succession** (`first a then b;`) means that b runs after a. `then b;` continues from the element just before it. `start` and `done` are the start and the end.
- Write a decision with `decide d;` followed by `if condition then a;` and `else b;`. Write parallel branches with `fork` and `join`.

**In Modelith** — The [activity diagram](/en/next/diagrams/activity) shows actions as rounded boxes, joined by arrows from the start circle.

## States and transitions

```sysml
package Fan {
    item def ButtonPressed;

    state def FanStates {
        entry; then off;
        state off;
        state on {
            entry action startMotor;
        }
        transition first off accept ButtonPressed then on;
        transition first on accept ButtonPressed then off;
    }
}
```

- Write **states** (`state`) inside a **state definition** (`state def`). `entry; then off;` sets the first state.
- A **transition** (`transition first a accept E then b;`) means "in state a, on receiving E, go to state b". You can also add `if condition` and `do action`.
- `entry`, `do` and `exit` inside a state describe what happens on entering it, while in it, and on leaving it.

**In Modelith** — The [state machine diagram](/en/next/diagrams/state-machine) shows states as rounded boxes and transitions as arrows labeled "trigger [condition] / action".

## Scenarios and messages

```sysml
package Doorbell {
    item def Ring;
    part def Visitor;
    part def Bell;
    occurrence def Visit {
        part visitor : Visitor;
        part bell : Bell;
        message press of Ring from visitor to bell;
    }
}
```

Inside a **scenario** (`occurrence def`), write the parts that take part and the **messages** (`message`) between them.

**In Modelith** — The [sequence diagram](/en/next/diagrams/sequence) shows the parts as lifelines and the messages as arrows.

## Views (diagrams you create)

```sysml
package Shop {
    part def Register;
    part def Scanner;
    requirement def FastCheckout;

    view Hardware : GeneralView {
        expose Shop::*;
        filter @SysML::PartDefinition;
    }
}
```

- A **view** (`view`) says which elements of the model to show, and how to draw them.
- `expose` names the elements to show, and `filter` narrows them down. `GeneralView` and others are the standard views of SysML v2.

**In Modelith** — Views are listed as 「作成した図」 (Diagrams you created) and open from the ＋ menu. You can also make one on screen with 「新しい図を作成」 (Create a new diagram). → [Creating a new diagram](/en/next/diagrams/create-diagram)

## Notes and comments

```sysml
package Robot {
    part def Arm {
        doc /* The arm that grips things */
    }
    comment armNote about Arm /* Keep the weight under 2 kg */
}
```

- `doc /* … */` describes an element (it also holds the text of a requirement).
- `comment … about A /* … */` is a note attached to element A.

**In Modelith** — `doc` appears as text in the box. `comment … about` appears as a note with a folded corner in the 「すべて」 (All) diagram and some others.

## Learning more

- See [Supported syntax](/en/next/sysml/support) for what Modelith can read.
- The SysML v2 specification, grammar and standard library are published at [Systems-Modeling/SysML-v2-Release](https://github.com/Systems-Modeling/SysML-v2-Release).
