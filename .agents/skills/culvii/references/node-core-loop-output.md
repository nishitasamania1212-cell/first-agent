# core.loopOutput

- Type ID: `core.loopOutput`
- Kind: `action`
- Credentials: not required
- Feedback mock: not required

## Props

- `values`: object; required
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'core-loop-output',
  name: 'core.loopOutput',
  type: 'core.loopOutput',
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii core.loopOutput node](https://culvii.com/docs/nodes/core/loop-output/).
