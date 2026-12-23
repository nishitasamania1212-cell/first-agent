# confluence

- Type ID: `confluence`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `atlassian_oauth`, `atlassian_api_token`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `page`
- `operation`: options; required; when resource=page
  - Values: `create`, `read`
- `spaceKey`: string; optional; when resource=page, operation=create
- `spaceId`: string; optional; when resource=page, operation=create
- `title`: string; required; when resource=page, operation=create
- `bodyFormat`: options; optional; when resource=page, operation=create
  - Values: `storage`, `wiki`, `atlas_doc_format`
- `body`: string; optional; when resource=page, operation=create
- `parentId`: string; optional; when resource=page, operation=create
- `status`: options; optional; when resource=page, operation=create
  - Values: `current`, `draft`
- `pageId`: string; required; when resource=page, operation=read
- `bodyFormat`: options; optional; when resource=page, operation=read
  - Values: `storage`, `atlas_doc_format`
- `siteUrl`: string; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'confluence',
  name: 'confluence',
  type: 'confluence',
  credentials: { name: 'atlassian_oauth', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii confluence node](https://culvii.com/docs/nodes/connectors/confluence/).
