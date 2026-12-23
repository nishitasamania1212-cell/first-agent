# googleDocs

- Type ID: `googleDocs`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `google_docs`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; optional
  - Values: `document`
- `operation`: options; optional; when resource=document
  - Values: `create`, `get`, `replaceText`, `appendText`
- `title`: string; required; when resource=document, operation=create
- `documentId`: string; required; when resource=document, operation=get
- `includeTabsContent`: boolean; optional; when resource=document, operation=get
- `fields`: string; optional; when resource=document, operation=get
- `documentId`: string; required; when resource=document, operation=replaceText
- `searchText`: string; required; when resource=document, operation=replaceText
- `replacementText`: string; optional; when resource=document, operation=replaceText
- `additionalFields`: object; optional; when resource=document, operation=replaceText
  - `matchCase`: boolean; optional
  - `requiredRevisionId`: string; optional
  - `targetRevisionId`: string; optional
- `documentId`: string; required; when resource=document, operation=appendText
- `text`: string; required; when resource=document, operation=appendText
- `additionalFields`: object; optional; when resource=document, operation=appendText
  - `requiredRevisionId`: string; optional
  - `targetRevisionId`: string; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'google-docs',
  name: 'googleDocs',
  type: 'googleDocs',
  credentials: { name: 'google_docs', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii googleDocs node](https://culvii.com/docs/nodes/connectors/google-docs/).
