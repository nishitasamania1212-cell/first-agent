# core.loop

- Type ID: `core.loop`
- Kind: `action`
- Credentials: not required
- Feedback mock: not required

## Props

- `items`: array; required
- `parallel`: boolean; required
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'core-loop',
  name: 'core.loop',
  type: 'core.loop',
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii core.loop node](https://culvii.com/docs/nodes/core/loop/).
