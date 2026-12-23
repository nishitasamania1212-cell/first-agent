# Surface display components

## Avatar

Initials derived from a name or email.

- Children: `none`

Props:

- `email` (string; bindable) — Fallback source for initials.

- `label` (string; bindable) — Text beside the avatar.

- `name` (string; bindable) — Name used for initials.

- `size` (string; literal; values: "sm" | "md" | "lg") — Avatar size.

## Badge

Small label with an explicit tone.

- Children: `none`

Props:

- `format` (string; literal; values: "text" | "number" | "compact" | "percent" | "currency" | "bytes" | "duration" | "date" | "datetime" | "time" | "list" | "json" | "boolean") — Display format.

- `maxChars` (number; literal; integer; min 1) — Maximum displayed characters.

- `text` (any; bindable) — Badge label.

- `tone` (string; literal; values: "neutral" | "info" | "success" | "warning" | "error") — Badge tone.

- `transform` (string; literal; values: "capitalize" | "title" | "upper" | "lower" | "humanize") — Text transform.

## Code

Monospace text block.

- Children: `none`
- Limits: `{"characters":20000}`

Props:

- `label` (string; bindable) — Block label.

- `text` (any; bindable) — Code or payload.

- `wrap` (boolean; literal) — Wrap long lines.

## DiffView

Structural JSON or line-by-line text comparison.

- Children: `none`
- Limits: `{"depth":6,"children":100,"lines":2000,"characters":200000}`

Props:

- `after` (any; bindable) — Proposed value.

- `before` (any; bindable) — Prior value.

- `mode` (string; literal; values: "json" | "text") — Comparison mode.

## Duration

A duration in milliseconds or between two instants.

- Children: `none`

Props:

- `end` (union; bindable) — End instant.
  - Variant 1: string; literal
  - Variant 2: number; literal

- `size` (string; literal; values: "xs" | "sm" | "md" | "lg") — Displayed value size.

- `start` (union; bindable) — Start instant.
  - Variant 1: string; literal
  - Variant 2: number; literal

- `tone` (string; literal; values: "default" | "muted" | "success" | "warning" | "error" | "info") — Displayed value tone.

- `unit` (string; literal; values: "seconds" | "ms") — Numeric instant unit.

- `value` (number; bindable; min 0) — Duration in milliseconds.

## EmailMessageCard

Inbox list or opened email message.

- Children: `none`
- Limits: `{"renderedMessages":50}`

Props:

- `body` (string; bindable) — Message body.

- `cc` (string; bindable) — Carbon-copy recipients.

- `date` (union; bindable) — Sent or received instant.
  - Variant 1: string; literal
  - Variant 2: number; literal

- `emptyText` (string; bindable) — Empty-state text.

- `fields` (object; literal) — Field-name mapping.

- `from` (string; bindable) — Sender.

- `labels` (array; bindable) — Message labels.
  - Items: string; literal

- `message` (object; bindable) — Single message.

- `messages` (array; bindable) — Message list.
  - Items: object; literal

- `snippet` (string; bindable) — Preview text.

- `subject` (string; bindable) — Subject.

- `to` (string; bindable) — Recipients.

- `unread` (boolean; bindable) — Unread state.

## FileChip

Metadata and download affordance for a produced file. Binding `file` alone does not make the chip clickable — declare `actions.default` as a `navigate` action with `href` bound to the same descriptor's `downloadUrl` path (e.g. `{ path: "/$binary/<step>/main/0/0/<key>/downloadUrl" }`), or the chip renders as a read-only file summary with no download button.

- Children: `none`
- Interaction: `single-action`

Props:

- `file` (object; bindable) — Binary descriptor.
  - `downloadUrl` (string; literal) — Protected download URL.
  - `fileName` (string; literal) — Original file name.
  - `key` (string; literal; required) — Binary property key.
  - `mimeType` (string; literal) — MIME type.
  - `size` (number; literal; min 0) — File size in bytes.

- `label` (string; bindable) — Displayed file name.

## Heading

A section title.

- Children: `none`

Props:

- `level` (number; literal; values: 1 | 2 | 3; integer) — Heading level.

- `maxChars` (number; literal; integer; min 1) — Maximum displayed characters.

- `text` (any; bindable) — Heading text.

- `transform` (string; literal; values: "capitalize" | "title" | "upper" | "lower" | "humanize") — Text transform.

## HtmlRenderer

Sandboxed HTML fragment renderer.

- Children: `none`
- Limits: `{"characters":20000}`

Props:

- `allowRemoteImages` (boolean; literal) — Allow remote HTTPS images.

- `emptyText` (string; bindable) — Empty-state text.

- `height` (number; literal; min 80; max 1200) — Frame height in pixels.

- `html` (string; bindable) — HTML markup.

- `label` (string; bindable) — Frame label.

## JsonInspector

Collapsible JSON tree and default fallback renderer.

- Children: `none`

Props:

- `collapsed` (boolean; literal) — Start collapsed.

- `value` (any; bindable) — Any JSON value.

## KeyValue

Declared label/value entries or a bound object.

- Children: `none`

Props:

- `columns` (number; literal; values: 1 | 2; integer) — Pairs per row.

- `dense` (boolean; literal) — Use tighter row spacing.

- `emptyText` (string; bindable) — Empty-state text.

- `entries` (array; bindable) — Declared label/value entries.
  - Items: object; literal
    - `currency` (string; literal) — ISO 4217 currency code.
    - `decimals` (number; literal; integer; min 0; max 20) — Fixed decimal places.
    - `format` (string; literal; values: "text" | "number" | "compact" | "percent" | "currency" | "bytes" | "duration" | "date" | "datetime" | "time" | "list" | "json" | "boolean") — Display format.
    - `label` (string; bindable) — Row label.
    - `map` (object; literal) — Map known displayed values to labels.
    - `maxChars` (number; literal; integer; min 1) — Maximum displayed characters.
    - `mono` (boolean; literal) — Render the value in monospace.
    - `tone` (string; literal; values: "default" | "muted" | "success" | "warning" | "error" | "info") — Displayed value tone.
    - `transform` (string; literal; values: "capitalize" | "title" | "upper" | "lower" | "humanize") — Text transform.
    - `type` (string; literal; values: "status") — Set to status to render a status pill.
    - `unit` (string; literal; values: "seconds" | "ms") — Numeric timestamp unit.
    - `value` (any; bindable) — Row value.

- `hideEmpty` (boolean; literal) — Hide missing values.

- `humanizeKeys` (boolean; literal) — Humanize object keys.

- `mono` (boolean; literal) — Render shorthand values in monospace.

- `value` (object; bindable) — Object whose keys become labels.

## Money

A formatted currency amount.

- Children: `none`

Props:

- `currency` (string; bindable) — ISO 4217 currency code.

- `decimals` (number; literal; integer; min 0; max 20) — Fixed decimal places.

- `signed` (boolean; literal) — Show explicit + and − signs on non-zero amounts.

- `size` (string; literal; values: "xs" | "sm" | "md" | "lg") — Displayed value size.

- `tone` (string; literal; values: "default" | "muted" | "success" | "warning" | "error" | "info") — Displayed value tone.

- `value` (number; bindable) — Currency amount.

## Stat

One prominent value with a label and caption.

- Children: `none`

Props:

- `caption` (any; bindable) — Caption below the value.

- `captionTransform` (string; literal; values: "capitalize" | "title" | "upper" | "lower" | "humanize") — Caption transform.

- `currency` (string; literal) — ISO 4217 currency code.

- `decimals` (number; literal; integer; min 0; max 20) — Fixed decimal places.

- `format` (string; literal; values: "text" | "number" | "compact" | "percent" | "currency" | "bytes" | "duration" | "date" | "datetime" | "time" | "list" | "json" | "boolean") — Display format.

- `label` (string; bindable) — Label above the value.

- `maxChars` (number; literal; integer; min 1) — Maximum displayed characters.

- `mono` (boolean; literal) — Render the value in monospace.

- `tone` (string; literal; values: "default" | "muted" | "success" | "warning" | "error" | "info") — Displayed value tone.

- `transform` (string; literal; values: "capitalize" | "title" | "upper" | "lower" | "humanize") — Text transform.

- `unit` (string; literal; values: "seconds" | "ms") — Numeric timestamp unit.

- `value` (any; bindable) — Displayed value.

## StatusPill

Semantic status pill for statuses, booleans, and HTTP codes.

- Children: `none`

Props:

- `format` (string; literal; values: "text" | "number" | "compact" | "percent" | "currency" | "bytes" | "duration" | "date" | "datetime" | "time" | "list" | "json" | "boolean") — Display format.

- `label` (any; bindable) — Displayed label.

- `maxChars` (number; literal; integer; min 1) — Maximum displayed characters.

- `status` (any; bindable) — Status value.

- `tone` (string; literal; values: "neutral" | "info" | "success" | "warning" | "error") — Forced tone.

- `transform` (string; literal; values: "capitalize" | "title" | "upper" | "lower" | "humanize") — Text transform.

## Table

Tabular view of an array.

- Children: `none`
- Limits: `{"renderedRows":100}`

Props:

- `columns` (array; literal) — Literal field names or column definitions.
  - Items: union; literal
    - Variant 1: string; literal
    - Variant 2: object; literal
      - `align` (string; literal; values: "left" | "center" | "right") — Cell alignment.
      - `currency` (string; literal) — ISO 4217 currency code.
      - `decimals` (number; literal; integer; min 0; max 20) — Fixed decimal places.
      - `format` (string; literal; values: "text" | "number" | "compact" | "percent" | "currency" | "bytes" | "duration" | "date" | "datetime" | "time" | "list" | "json" | "boolean") — Display format.
      - `header` (string; literal) — Column heading.
      - `key` (string; literal; required) — Field name inside each row.
      - `map` (object; literal) — Map known displayed values to labels.
      - `maxChars` (number; literal; integer; min 1) — Maximum displayed characters.
      - `mono` (boolean; literal) — Render cells in monospace.
      - `tone` (string; literal; values: "default" | "muted" | "success" | "warning" | "error" | "info") — Displayed value tone.
      - `transform` (string; literal; values: "capitalize" | "title" | "upper" | "lower" | "humanize") — Text transform.
      - `type` (string; literal; values: "status") — Set to status to render status pills.
      - `unit` (string; literal; values: "seconds" | "ms") — Numeric timestamp unit.

- `dense` (boolean; literal) — Use tighter rows.

- `emptyText` (string; bindable) — Empty-state text.

- `items` (array; bindable) — Rows to render.
  - Items: any; literal

## Text

Body text with shared formatting.

- Children: `none`

Props:

- `currency` (string; literal) — ISO 4217 currency code.

- `decimals` (number; literal; integer; min 0; max 20) — Fixed decimal places.

- `format` (string; literal; values: "text" | "number" | "compact" | "percent" | "currency" | "bytes" | "duration" | "date" | "datetime" | "time" | "list" | "json" | "boolean") — Display format.

- `maxChars` (number; literal; integer; min 1) — Maximum displayed characters.

- `mono` (boolean; literal) — Render in monospace.

- `muted` (boolean; literal) — Shorthand for the muted tone.

- `size` (string; literal; values: "xs" | "sm" | "md" | "lg") — Displayed value size.

- `text` (any; bindable) — Value to display.

- `tone` (string; literal; values: "default" | "muted" | "success" | "warning" | "error" | "info") — Displayed value tone.

- `transform` (string; literal; values: "capitalize" | "title" | "upper" | "lower" | "humanize") — Text transform.

- `unit` (string; literal; values: "seconds" | "ms") — Numeric timestamp unit.

- `weight` (string; literal; values: "normal" | "medium" | "semibold") — Font weight.

## Timestamp

ISO or epoch timestamp.

- Children: `none`

Props:

- `format` (string; literal; values: "datetime" | "date" | "time" | "smart") — Timestamp format.

- `relative` (boolean; literal) — Display relative time.

- `size` (string; literal; values: "xs" | "sm" | "md" | "lg") — Displayed value size.

- `tone` (string; literal; values: "default" | "muted" | "success" | "warning" | "error" | "info") — Displayed value tone.

- `unit` (string; literal; values: "seconds" | "ms") — Numeric timestamp unit.

- `value` (union; bindable) — ISO string or epoch number.
  - Variant 1: string; literal
  - Variant 2: number; literal
