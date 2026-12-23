# microsoftEntra

- Type ID: `microsoftEntra`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `microsoft_graph_app`, `microsoft_entra`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `user`
- `operation`: options; required; when resource=user
  - Values: `revokeSessions`, `disable`, `enable`, `get`
- `email`: string; required; when resource=user
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'microsoft-entra',
  name: 'microsoftEntra',
  type: 'microsoftEntra',
  credentials: { name: 'microsoft_graph_app', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii microsoftEntra node](https://culvii.com/docs/nodes/connectors/microsoft-entra/).
