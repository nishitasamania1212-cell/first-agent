# clickupDoc

- Type ID: `clickupDoc`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `clickup`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `doc`
- `operation`: options; required; when resource=doc
  - Values: `create`, `read`
- `workspaceId`: string; required; when resource=doc, operation=create
- `name`: string; required; when resource=doc, operation=create
- `parentType`: options; required; when resource=doc, operation=create
  - Values: `12`, `4`, `5`, `6`
- `parentId`: string; optional; when resource=doc, operation=create
- `content`: string; optional; when resource=doc, operation=create
- `workspaceId`: string; required; when resource=doc, operation=read
- `docId`: string; required; when resource=doc, operation=read
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'clickup-doc',
  name: 'clickupDoc',
  type: 'clickupDoc',
  credentials: { name: 'clickup', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii clickupDoc node](https://culvii.com/docs/nodes/connectors/clickup-doc/).
