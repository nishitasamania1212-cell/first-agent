# Surface layout components

## Card

Bordered container with an optional header and status.

- Children: `single`

Props:

- `dense` (boolean; literal) — Use tighter body padding.

- `map` (object; literal) — Map known displayed values to labels.

- `status` (any; bindable) — Status value used to derive the header pill.

- `statusLabel` (any; bindable) — Header status label.

- `statusTone` (string; literal; values: "neutral" | "info" | "success" | "warning" | "error") — Forced status tone.

- `subtitle` (string; bindable) — Header subtitle.

- `title` (string; bindable) — Header title.

- `transform` (string; literal; values: "capitalize" | "title" | "upper" | "lower" | "humanize") — Status label transform.

## Divider

Horizontal rule between content blocks.

- Children: `none`

Props:

_No props._

## Form

Groups wait-surface inputs and actions.

- Children: `list`

Props:

- `title` (string; bindable) — Form heading.

## Grid

Responsive equal-width columns.

- Children: `list`

Props:

- `columns` (number; literal; values: 1 | 2 | 3 | 4; integer) — Column count.

- `gap` (string; literal; values: "xs" | "sm" | "md" | "lg") — Spacing between children.

## Row

Wrapping horizontal group.

- Children: `list`

Props:

- `align` (string; literal; values: "start" | "center" | "end" | "baseline") — Cross-axis alignment.

- `gap` (string; literal; values: "xs" | "sm" | "md" | "lg") — Spacing between children.

- `justify` (string; literal; values: "between") — Set to between to push children apart.

## Section

Labelled group with one child.

- Children: `single`

Props:

- `collapsible` (boolean; literal) — Allow the section to be folded.

- `defaultOpen` (boolean; literal) — Initial collapsible state.

- `description` (string; bindable) — Section description.

- `title` (string; bindable) — Section label.

## Stack

Vertical stack and the default surface container.

- Children: `list`

Props:

- `gap` (string; literal; values: "xs" | "sm" | "md" | "lg") — Spacing between children.
