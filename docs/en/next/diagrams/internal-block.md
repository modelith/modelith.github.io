# Internal block diagram

The 「内部ブロック図」 (Internal block diagram) shows **what is inside** one part definition. Its parts, ports, connections and flows are drawn inside a frame for the part definition.
It corresponds to the internal block diagram (ibd) of SysML v1. In SysML v2 it is an InterconnectionView.

![Internal block diagram of the robot vacuum (Vacuum). The battery's power port connects to motor and controller](/images/next/diagram-internal-block.jpg)

## Choose the subject

There is one internal block diagram for each part definition with parts. Choose which one to look inside with 「対象ブロック」 (Block) in the sub bar.
You can also press 「開く」 (Open) on a part definition in the model tree. The tab shows the subject's name, like 「内部ブロック図：Vacuum」.

## What it shows

| Element or relationship | Drawn as | Example in text |
| --- | --- | --- |
| The part definition you are looking at | The outer frame | `part def Vacuum { … }` |
| Part | A rounded «part» box (`name : type`) | `part battery : Battery;` |
| Part inside a part | Drawn inside the outer part | `part def Battery { part cell : Cell; }` |
| Port | A small square on the edge of the part, with its name | `part def Battery { port pwr : PowerPort; }` |
| Port of the subject itself | A small square on the frame, with its name (inputs on the left, outputs on the right, both directions at the bottom) | `part def Vacuum { in port charge : PowerPort; }` |
| Port of a part without a type | Ports written in the part's body are drawn on its edge | `part sensor { out port data; }` |
| Connection | A line between parts or ports | `connect battery.pwr to motor.pwr;`, `connection c : C connect a.p to b.p;`, `interface …` |
| Connection with three or more ends | Lines from a filled dot to each end | `connect (a, b, c);` |
| Flow | An arrow | `flow from sensor to controller;`, `flow of Water from tank.out to pump.in;` |
| Binding (makes values equal) | A line marked "=" | `bind a.x = b.y;` |

Lines that point to deeply nested parts, such as `controller.board.relay.coil`, are followed all the way in. Names that cannot be followed are reported in the problem list.

## Working in the diagram

- **Place a part** — Choose a part definition with 「部品を置く…」 (Place a part…) in the palette and click in the diagram. `part name : Type;` is added to the subject. You can also right-click an empty spot and choose 「ここに部品を置く」 (Place a part here).
- **Link parts** — Right-click a part and choose 「関係を追加…」 (Add relationship…), or drag from the 「＋」 on its edge, then choose the other part. Pressing 「信号・物理量を流す（flow）」 (Flow of a signal or quantity) adds `flow from a to b;`.
- **Delete** — Select a part or line and press Delete, or right-click and choose 「削除」 (Delete) or 「関係を削除」 (Delete relationship).

## Ports

- Right-click a port to change its direction with 「向き：入力」 (Direction: in), 「向き：出力」 (out) or 「向き：双方向」 (both), or to remove it with 「ポートを削除」 (Delete port).
- Drag a port to move it along the edge of its part (the position is saved in the diagram layout).
- Right-click the end of a line that is not a port and choose 「ポートにする…」 (Make it a port…) to give it a name and type. A `port` declaration is added to the text. This also works for parts inside parts. The end of the line is rewritten and keeps its path through the parts, such as `a.x.i`.

### Ports on the frame

Ports of the subject itself, where it connects to the outside, are drawn on the frame, along with the lines to them. Inputs (`in`) are on the left, outputs (`out`) on the right, and ports in both directions (`inout`, or no direction) at the bottom.
Lines to ports on the frame can be selected and deleted like any other. Write new ones in text.

```sysml
part def Vacuum {
    in port charge : PowerPort;
    part battery : Battery;
    connect charge to battery.pwr;
}
```

## Writing it in text

These **cannot be added or changed in the diagram. Write them in text.**

- Connections (`connect`), connections with three or more ends, bindings (`bind`), and flows of items (`flow of Water …`)
- Renaming a part (in the diagram, its name is made from its type's name)
- Parts inside parts
- Ports on the frame (ports of the subject itself) and the lines to them

```sysml
part def Vacuum {
    part battery : Battery;
    part motor : SuctionMotor;
    connect battery.pwr to motor.pwr;
}
part def Battery {
    port pwr : PowerPort;
    part cell : Cell;
}
```

## Limitations

- You cannot draw a new line in the diagram from a port on the frame (write it in text).

::: tip Example model
The model in this diagram is <a href="/examples/en/robot-vacuum.sysml" download>robot-vacuum.sysml</a>.
:::
