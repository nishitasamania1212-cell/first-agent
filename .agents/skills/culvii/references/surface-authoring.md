# Surface authoring

Choose components from the use case and expected node data, then verify every prop in the generated catalog pages.

For workflow-attached surfaces, make selection, validation, preview, and approval decisions through [surface configuration and visual approval](surface-feedback.md).

- Objects: `KeyValue`; wrap important groups in `Card` or `Section`.
- Arrays: `Table` for comparable records, or repeated domain cards composed with layout components.
- Metrics: `Stat`, `Money`, `Duration`, or `Timestamp`.
- Files: `FileChip` bound through `$binary`. Binding `file` alone renders a read-only file
  summary — it is NOT clickable until you also declare `actions.default` as a `navigate` action
  whose `href` points at the same descriptor's `downloadUrl`:
  ```ts
  {
    id: 'file', type: 'FileChip',
    props: { file: { path: '/$binary/Render Report/main/0/0/report' } },
    actions: {
      default: { type: 'navigate', href: { path: '/$binary/Render Report/main/0/0/report/downloadUrl' } },
    },
  }
  ```
- Human decisions: a wait `Form` with input components and declared `form.fields` (decisions are made with the console's decision bar; `Button` is for `navigate` links only).
- Raw/debug values: `JsonInspector` or `Code`.

A definition uses `schema: 'kit.ui/v1'`, a root component ID, a flat component document list, and an optional wait form. `root` and `children` contain IDs. Never embed a component object directly inside `children`.

```ts
definition: {
  schema: 'kit.ui/v1', root: 'outer', components: [
    { id: 'outer', type: 'Stack', children: ['card'] },
    { id: 'card', type: 'Card', props: { title: 'Result' }, children: ['inner'] },
    { id: 'inner', type: 'Stack', children: ['status'] },
    { id: 'status', type: 'StatusPill', props: { status: { path: '/$output/Run/main/0/0/status' } } },
  ],
}
```

Recursive Stack/Card/Section graphs are valid up to platform depth 12. Recursive prop schemas are also supported. Component IDs must be unique, reachable from the root, and referenced once according to each component's child mode. The complete catalog is split into [layout](surface-layout.md), [display](surface-display.md), and [input/actions](surface-input-actions.md).
