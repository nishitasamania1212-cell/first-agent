# core.merge

- Type ID: `core.merge`
- Kind: `action`
- Credentials: not required
- Feedback mock: not required

## Props

- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'core-merge',
  name: 'core.merge',
  type: 'core.merge',
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii core.merge node](https://culvii.com/docs/nodes/core/merge/).
