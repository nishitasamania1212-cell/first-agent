# prometheus

- Type ID: `prometheus`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `prometheus`, `prometheus_noauth`, `prometheus_bearer`, `prometheus_headers`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `query`, `metadata`
- `operation`: options; required; when resource=query
  - Values: `instantQuery`, `rangeQuery`
- `operation`: options; required; when resource=metadata
  - Values: `getTargets`, `getAlerts`
- `query`: string; required; when resource=query, operation=instantQuery
- `time`: string; optional; when resource=query, operation=instantQuery
- `query`: string; required; when resource=query, operation=rangeQuery
- `start`: string; required; when resource=query, operation=rangeQuery
- `end`: string; required; when resource=query, operation=rangeQuery
- `step`: string; required; when resource=query, operation=rangeQuery
- `state`: options; required; when resource=metadata, operation=getTargets
  - Values: `any`, `active`, `dropped`
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'prometheus',
  name: 'prometheus',
  type: 'prometheus',
  credentials: { name: 'prometheus', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii prometheus node](https://culvii.com/docs/nodes/connectors/prometheus/).
