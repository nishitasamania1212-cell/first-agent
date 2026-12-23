# grafanaQuery

- Type ID: `grafanaQuery`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `grafana`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `query`
- `operation`: options; required; when resource=query
  - Values: `queryDataSource`
- `datasourceUid`: string; required; when resource=query, operation=queryDataSource
- `query`: json; required; when resource=query, operation=queryDataSource
- `from`: string; optional; when resource=query, operation=queryDataSource
- `to`: string; optional; when resource=query, operation=queryDataSource
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'grafana-query',
  name: 'grafanaQuery',
  type: 'grafanaQuery',
  credentials: { name: 'grafana', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii grafanaQuery node](https://culvii.com/docs/nodes/connectors/grafana-query/).
