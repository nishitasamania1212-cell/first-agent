# elasticsearch

- Type ID: `elasticsearch`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `elasticsearch`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `document`
- `operation`: options; required; when resource=document
  - Values: `search`, `updateDocument`
- `index`: string; required; when resource=document, operation=search
- `query`: json; required; when resource=document, operation=search
- `size`: number; optional; when resource=document, operation=search
- `offset`: number; optional; when resource=document, operation=search
- `sort`: json; optional; when resource=document, operation=search
- `retryOnEmptyHits`: boolean; optional; when resource=document, operation=search
- `retryDelaysSec`: array; optional; when resource=document, operation=search, retryOnEmptyHits=true
- `index`: string; required; when resource=document, operation=updateDocument
- `id`: string; required; when resource=document, operation=updateDocument
- `fields`: json; required; when resource=document, operation=updateDocument
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'elasticsearch',
  name: 'elasticsearch',
  type: 'elasticsearch',
  credentials: { name: 'elasticsearch', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii elasticsearch node](https://culvii.com/docs/nodes/connectors/elasticsearch/).
