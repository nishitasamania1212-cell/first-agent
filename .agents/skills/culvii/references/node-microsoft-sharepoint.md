# microsoftSharepoint

- Type ID: `microsoftSharepoint`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `sharepoint`, `microsoft_graph_app`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `sharepointItem`, `sharepointList`
- `operation`: options; required; when resource=sharepointItem
  - Values: `getMany`, `getOne`, `create`, `update`, `delete`
- `siteId`: options; required; when resource=sharepointItem
- `listId`: options; required; when resource=sharepointItem
- `limit`: number; optional; when resource=sharepointItem, operation=getMany
- `returnFields`: string; optional; when resource=sharepointItem, operation=getMany|getOne
- `itemId`: string; required; when resource=sharepointItem, operation=getOne|update|delete
- `contentTypeId`: options; required; when resource=sharepointItem, operation=create|update
- `fields`: resourceMapper; required; when resource=sharepointItem, operation=create|update
- `operation`: options; required; when resource=sharepointList
  - Values: `getMany`
- `siteId`: options; required; when resource=sharepointList
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'microsoft-sharepoint',
  name: 'microsoftSharepoint',
  type: 'microsoftSharepoint',
  credentials: { name: 'sharepoint', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii microsoftSharepoint node](https://culvii.com/docs/nodes/connectors/sharepoint/).
