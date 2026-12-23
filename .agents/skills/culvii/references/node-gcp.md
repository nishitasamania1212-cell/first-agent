# gcp

- Type ID: `gcp`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `gcp_service_account`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `api`, `project`
- `operation`: options; required; when resource=api
  - Values: `request`
- `operation`: options; required; when resource=project
  - Values: `search`
- `service`: string; required; when resource=api, operation=request
- `method`: options; required; when resource=api, operation=request
  - Values: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`
- `path`: string; required; when resource=api, operation=request
- `projectId`: string; optional; when resource=api, operation=request
- `query`: json; optional; when resource=api, operation=request
- `body`: json; optional; when resource=api, operation=request
- `returnAll`: boolean; optional; when resource=api, operation=request
- `maxItems`: number; optional; when resource=api, operation=request
- `searchQuery`: string; optional; when resource=project, operation=search
- `pageSize`: number; optional; when resource=project, operation=search
- `returnAll`: boolean; optional; when resource=project, operation=search
- `maxItems`: number; optional; when resource=project, operation=search
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'gcp',
  name: 'gcp',
  type: 'gcp',
  credentials: { name: 'gcp_service_account', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii gcp node](https://culvii.com/docs/nodes/connectors/gcp/).
