# core.set

- Type ID: `core.set`
- Kind: `action`
- Credentials: not required
- Feedback mock: not required

## Props

- `values`: object; required
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'core-set',
  name: 'core.set',
  type: 'core.set',
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii core.set node](https://culvii.com/docs/nodes/core/set/).
