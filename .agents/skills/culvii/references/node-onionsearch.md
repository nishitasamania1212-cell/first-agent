# onionsearch

- Type ID: `onionsearch`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `onionsearch`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `queries`: array; required
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'onionsearch',
  name: 'onionsearch',
  type: 'onionsearch',
  credentials: { name: 'onionsearch', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii onionsearch node](https://culvii.com/docs/nodes/connectors/onionsearch/).
