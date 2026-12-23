# Surface input and action components

## Button

Navigation link button (supports only the "navigate" action).

- Children: `none`
- Interaction: `single-action`

Props:

- `disabled` (boolean; bindable) — Disabled state.

- `label` (string; bindable) — Button label.

- `variant` (string; literal; values: "primary" | "default" | "danger") — Button variant.

## Checkbox

Boolean form input.

- Children: `none`
- Interaction: `input`

Props:

- `description` (string; bindable) — Helper text.

- `disabled` (boolean; bindable) — Disabled state.

- `label` (string; bindable) — Text beside the checkbox.

## Select

Single-choice form input.

- Children: `none`
- Interaction: `input`

Props:

- `disabled` (boolean; bindable) — Disabled state.

- `label` (string; bindable) — Field label.

- `options` (array; bindable) — Literal or bound options.
  - Items: union; literal
    - Variant 1: string; literal
    - Variant 2: number; literal
    - Variant 3: object; literal
      - `label` (string; literal) — Displayed option label.
      - `value` (union; literal; required) — Submitted option value.
        - Variant 1: string; literal
        - Variant 2: number; literal

- `placeholder` (string; bindable) — Placeholder.

## TextArea

Multi-line form input.

- Children: `none`
- Interaction: `input`

Props:

- `disabled` (boolean; bindable) — Disabled state.

- `label` (string; bindable) — Field label.

- `placeholder` (string; bindable) — Placeholder.

- `rows` (number; literal; integer; min 1) — Visible rows.

## TextField

Single-line form input.

- Children: `none`
- Interaction: `input`

Props:

- `disabled` (boolean; bindable) — Disabled state.

- `label` (string; bindable) — Field label.

- `placeholder` (string; bindable) — Placeholder.

- `type` (string; literal; values: "text" | "number" | "email" | "url") — HTML input type.

## Reserved and rejected component types

- `Accordion` — unsupported and rejected by validation.
- `AgentRunPanel` — unsupported and rejected by validation.
- `CalendarEventCard` — unsupported and rejected by validation.
- `DatePicker` — unsupported and rejected by validation.
- `ErrorPanel` — unsupported and rejected by validation.
- `Icon` — unsupported and rejected by validation.
- `Image` — unsupported and rejected by validation.
- `List` — unsupported and rejected by validation.
- `Markdown` — unsupported and rejected by validation.
- `ProgressBar` — unsupported and rejected by validation.
- `RadioGroup` — unsupported and rejected by validation.
- `SlackMessageCard` — unsupported and rejected by validation.
- `SlackThread` — unsupported and rejected by validation.
- `Spacer` — unsupported and rejected by validation.
- `Spinner` — unsupported and rejected by validation.
- `Tabs` — unsupported and rejected by validation.
- `Timeline` — unsupported and rejected by validation.
- `ToolCallCard` — unsupported and rejected by validation.
- `Tree` — unsupported and rejected by validation.

## Slot policies

- Output: actions navigate; forms rejected.
- Wait: actions navigate; forms allowed (decisions are made with the console decision bar; `ApproveRejectBar` and `Button` actions `node.resume` / `node.stop` are retired).
