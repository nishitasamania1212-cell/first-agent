# kubernetes

- Type ID: `kubernetes`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `kubernetes_token`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `cluster`, `resource`
- `operation`: options; required; when resource=cluster
  - Values: `listNamespaces`
- `operation`: options; required; when resource=resource
  - Values: `list`
- `labelSelector`: string; optional; when resource=cluster, operation=listNamespaces
- `fieldSelector`: string; optional; when resource=cluster, operation=listNamespaces
- `returnAll`: boolean; optional; when resource=cluster, operation=listNamespaces
- `limit`: number; optional; when resource=cluster, operation=listNamespaces
- `maxItems`: number; optional; when resource=cluster, operation=listNamespaces
- `continueToken`: string; optional; when resource=cluster, operation=listNamespaces
- `outputFormat`: options; optional; when resource=cluster, operation=listNamespaces
  - Values: `full`, `table`
- `apiVersion`: string; required; when resource=resource, operation=list
- `resourceType`: string; required; when resource=resource, operation=list
- `namespace`: string; optional; when resource=resource, operation=list
- `labelSelector`: string; optional; when resource=resource, operation=list
- `fieldSelector`: string; optional; when resource=resource, operation=list
- `returnAll`: boolean; optional; when resource=resource, operation=list
- `limit`: number; optional; when resource=resource, operation=list
- `maxItems`: number; optional; when resource=resource, operation=list
- `continueToken`: string; optional; when resource=resource, operation=list
- `outputFormat`: options; optional; when resource=resource, operation=list
  - Values: `full`, `table`
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'kubernetes',
  name: 'kubernetes',
  type: 'kubernetes',
  credentials: { name: 'kubernetes_token', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii kubernetes node](https://culvii.com/docs/nodes/connectors/kubernetes/).
