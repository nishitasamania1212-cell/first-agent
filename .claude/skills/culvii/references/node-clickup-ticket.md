# clickupTicket

- Type ID: `clickupTicket`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `clickup`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `ticket`
- `operation`: options; required; when resource=ticket
  - Values: `create`, `update`, `updateStatus`, `updateDescription`
- `listId`: string; required; when resource=ticket, operation=create
- `name`: string; required; when resource=ticket, operation=create
- `description`: string; optional; when resource=ticket, operation=create
- `status`: string; optional; when resource=ticket, operation=create
- `assignees`: string; optional; when resource=ticket, operation=create
- `priority`: options; optional; when resource=ticket, operation=create
  - Values: ``, `1`, `2`, `3`, `4`
- `taskId`: string; required; when resource=ticket, operation=update
- `name`: string; optional; when resource=ticket, operation=update
- `description`: string; optional; when resource=ticket, operation=update
- `status`: string; optional; when resource=ticket, operation=update
- `priority`: options; optional; when resource=ticket, operation=update
  - Values: ``, `1`, `2`, `3`, `4`
- `taskId`: string; required; when resource=ticket, operation=updateStatus
- `status`: string; required; when resource=ticket, operation=updateStatus
- `taskId`: string; required; when resource=ticket, operation=updateDescription
- `description`: string; required; when resource=ticket, operation=updateDescription
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'clickup-ticket',
  name: 'clickupTicket',
  type: 'clickupTicket',
  credentials: { name: 'clickup', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii clickupTicket node](https://culvii.com/docs/nodes/connectors/clickup-ticket/).
