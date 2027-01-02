---
aside: false
---

# Supported syntax

Modelith supports SysML v2 text starting with the most commonly used parts.
Syntax it cannot read yet is usually reported in the problem list as 「まだ扱えない」 (not supported yet), though some of it is skipped without a message.

This is a summary as of **0.3.0-beta.1** (checked against the [SysML v2 specification](https://github.com/Systems-Modeling/SysML-v2-Release) on 2026-10-20, with syntax supported since then added). For the detailed status of each item, see the [SysML v2 conformance table](https://github.com/modelith/modelith/blob/dev/docs/reference/sysml-conformance.md) in the modelith repository (in Japanese).

## Summary

The table covers the **120 items** of textual syntax in the specification's grammar (BNF).

| Status | Items | Meaning |
| --- | --- | --- |
| Supported | 105 | Read into the model and shown in the tree and diagrams (element details are in the inspector) |
| Partly supported | 11 | Only part of it is read, or its contents are not used |
| Not supported | 4 | Not read (this includes items that are skipped without an error) |

::: info About conformance
Modelith is based on the SysML v2 and KerML specifications but does not claim conformance to them.
Think of it as an editor that reads and writes the main parts of the textual notation and draws them as diagrams.
:::

## Status by kind of syntax

| Group | Syntax | Status | What is missing | Planned |
| --- | --- | :---: | --- | --- |
| Packages | `package` (including nested), `library package` | Supported | The library mark is not recorded | — |
| | `import` (including `::*` and `::**`), visibility `private` and `public` | Partly | With a folder open, packages in other files can be imported too. `import all` is not treated differently. The standard library is not bundled, so it cannot be imported | 0.5.0 or later |
| Names | Quoted names `'Fuel Tank'`, short names `<R1>`, qualified names `A::B` | Supported | With a folder open, names in other files are resolved too ([Multiple files](/en/next/guide/files#multiple-files)) | |
| | `alias` | Partly | Aliases in other files are not resolved | Undecided |
| Structure | Definitions and usages of `part`, `item`, `attribute`, `port`, `enum` and `occurrence`; `event occurrence`, `timeslice`, `snapshot`, `individual` | Supported | | |
| | Typing `:`, specialization `:>`, redefinition `:>>`, references `::>`, multiplicity `[0..4]`, values `=`, `:=` and `default`, directions `in` and `out` | Supported | | |
| | Features without a keyword `x : Real;`, `ref r;`, crossing `=>` and `crosses`, conjugated ports `~Pt` | Supported | | |
| Links | `connection`, `connect` (including three or more ends), `interface` (including the form without `connect`), `bind`, `allocate`, `dependency` | Supported | | |
| | `flow`, `flow def`, `message`, `succession flow` (including the short form without `from`) | Supported | | |
| Behavior | `action`, succession `first … then`, `fork`, `join`, `merge`, `decide`, `send`, `accept`, `assign`, `terminate`, `if`, `while`, `for` | Supported | | |
| | `state`, `transition` (trigger, condition, action and the short forms), `entry`, `do`, `exit`, `parallel` | Supported | Transitions inside a state usage are not drawn | Undecided |
| | `perform` and `exhibit` (including references to existing elements, `perform x.y;` and `exhibit s;`), `calc`, `constraint` | Supported | | |
| Requirements and verification | `requirement`, `subject`, `stakeholder`, `actor`, `concern`, `case`, `analysis`, `verification`, `use case`, `#derivation dependency` | Supported | | |
| | `satisfy` (including the forms without `by` and with a declaration), `frame` | Supported | | |
| | `verify` (including inside a verification usage without a type), `objective`, `assume`, `require`, `assert constraint`, `assert not` | Supported | | |
| Views | `view`, `view def`, `expose`, `filter` (expressions with `and`, `or`, `not` and so on), `render`, filtered imports `import P::*[@F]`, `filter` directly under a package | Partly | `filter` that compares metadata values (such as `level > 1`), and `render` as a table or as text, cannot be used | 0.4.0 (tables), 0.5.0 (comparing values) |
| Annotations | `doc`, `comment … about` (notes), `rep`, `metadata def`, `#M`, `metadata … about`, user-defined keywords | Supported | `doc` and metadata in the body of a relationship (`dependency`, `alias`) or of an unnamed statement (such as `satisfy … { … }`) are not recorded (nor attached to the outer element) | Undecided |
| Expressions | Expressions, units `1500 [kg]`, `->collect{ … }` | Partly | Expressions that do not fit the grammar are reported as syntax errors. Expressions are not calculated, and names inside them are not checked | 0.5.0 |
| Other | KerML, the standard library, the model interchange format (`.kpar`) | Not supported | KerML declarations are reported as not supported yet | 0.4.0 (KerML), 0.5.0 (standard library), undecided (`.kpar`) |

## Diagrams (standard views)

| Kind of diagram (standard SysML v2 view) | Status | What is missing | Planned |
| --- | :---: | --- | --- |
| Block definition and general diagrams (GeneralView) | Partly | `use case` usages directly under a package and `case def` are not drawn. There are no symbols for use case ellipses or actors | 0.6.0 (use case diagram) |
| Internal block diagram (InterconnectionView) | Partly | You cannot draw a new line in the diagram to a port on the frame (a port of the subject itself) | Undecided |
| Activity diagram (ActionFlowView) | Supported | Directions and declarations of parameters are changed in text | — |
| State machine diagram (StateTransitionView) | Partly | Transitions inside a state usage, and state definitions after the first, are not drawn | Undecided |
| Sequence diagram (SequenceView) | Partly | There are no frames for branches and loops (`alt`, `loop`), and events and their order cannot be added in the diagram | Undecided |
| Geometry, grid and browser (GeometryView, GridView, BrowserView) | Not supported | Drawn as a general diagram instead, with a message | 0.4.0 (grid), undecided (others) |

## What is not available yet

| Feature | Planned |
| --- | --- |
| Aliases (`alias`) in other files | Undecided |
| Calculating expressions and units; comparing metadata values in a view's `filter` (such as `level > 1`) | 0.5.0 |
| KerML syntax | 0.4.0 |
| Bundling the standard library | 0.5.0 |
| Diagrams as tables (`asElementTable`) | 0.4.0 |
| Diagrams as text (`asTextualNotation`) | Undecided |
| The model interchange format (`.kpar`) | Undecided |

Plans may be reordered based on what users tell us. If you need some syntax, please let us know on [GitHub Issues](https://github.com/modelith/modelith/issues/new/choose).
Syntax supported so far is in the [release notes](/en/releases/), and what comes next is in the [roadmap](/en/roadmap).
