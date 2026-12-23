# Runtime values

Workflow expressions and surface bindings are different languages. Do not mix them.

## Workflow expressions

Step params are resolved recursively through nested objects and arrays. A value consisting entirely of an expression preserves its runtime type; interpolation inside other text always returns a string.

```ts
params: { values: {
  object: "={{ $('Prepare').json.payload }}",
  nested: { ids: ["={{ $('Prepare').json.id }}", '={{ $system.execId }}'] },
  message: "Account {{ $('Prepare').json.account }} is ready",
} }
```

Selectors:

- `$json.field` or `json.field`: the item this step received on its input, i.e. the output of the step directly before it on this branch. In the first step of a loop body it is the current loop item. It is never the step's own params.
- `$item.json.field` or `$item.field`: current loop item.
- `$('Step Name').json.field`: named step, default port and item index.
- `$('Step Name').binary`: named step binary output.
- `$('Step Name:port')[2].json.field`: named port and index.
- `$system.execId`, `$system.workflowId`, `$system.node.id`: execution metadata.

The `.json` segment after a named step is optional. Use step names, not IDs. Expressions are selectors, not JavaScript.

For a `core.agent` step named `Classify` whose `outputFormat` schema requires `label`, use `"={{ $('Classify').json.label }}"`. The schema describes the JSON payload directly, not a nested `response` field. See [structured agent output](agent-output.md) for the schema and a complete downstream example.

Only reference steps that run before this one on the same path. `$('Step Name')` sees a step only if it is upstream of the current step. A step on another `core.if`/`core.switch` branch, or one that did not run, does not resolve. A value that is entirely such an expression is then passed on as the literal text `={{ ... }}`, not as an empty value; interpolated text gets an empty string instead. After mutually exclusive branches, read each branch's result through the step that joins them, using `$json`. Never treat a non-empty value as proof that a referenced step produced output.

## Surface bindings

A binding is an object such as `{ path: '/$output/Prepare/main/0/0/account', default: 'Unknown', format: 'text' }`. Its `path` is a JSON Pointer rooted at:

- `$output`: current surfaced step output.
- `$input`: ancestor step output.
- `$exec`: execution metadata.
- `$binary`: safe binary descriptors, not raw bytes.
- `$form`: wait-surface form state only.

Output/input/binary paths use `/<root>/<step name>/<port>/<output index>/<item index>/...`. Escape `~` as `~0` and `/` as `~1` in every JSON Pointer segment. A real `null` is not replaced by `default`.
