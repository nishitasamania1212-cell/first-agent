# grafanaDashboard

- Type ID: `grafanaDashboard`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `grafana`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `dashboard`
- `operation`: options; required; when resource=dashboard
  - Values: `createUpdate`, `get`, `list`
- `dashboard`: json; required; when resource=dashboard, operation=createUpdate
- `folderUid`: string; optional; when resource=dashboard, operation=createUpdate
- `overwrite`: boolean; optional; when resource=dashboard, operation=createUpdate
- `message`: string; optional; when resource=dashboard, operation=createUpdate
- `uid`: string; required; when resource=dashboard, operation=get
- `query`: string; optional; when resource=dashboard, operation=list
- `folderUids`: string; optional; when resource=dashboard, operation=list
- `limit`: number; optional; when resource=dashboard, operation=list
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'grafana-dashboard',
  name: 'grafanaDashboard',
  type: 'grafanaDashboard',
  credentials: { name: 'grafana', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii grafanaDashboard node](https://culvii.com/docs/nodes/connectors/grafana-dashboard/).
