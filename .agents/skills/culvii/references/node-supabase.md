# supabase

- Type ID: `supabase`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `supabase`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `database`, `storage`
- `operation`: options; required; when resource=database
  - Values: `getRows`, `insertRow`, `updateRows`, `upsertRow`, `deleteRows`, `callFunction`
- `operation`: options; required; when resource=storage
  - Values: `uploadFile`, `downloadFile`, `listFiles`, `deleteFile`
- `table`: string; required; when resource=database, operation=getRows
- `columns`: string; optional; when resource=database, operation=getRows
- `filters`: json; optional; when resource=database, operation=getRows
- `order`: string; optional; when resource=database, operation=getRows
- `limit`: number; optional; when resource=database, operation=getRows
- `table`: string; required; when resource=database, operation=insertRow
- `rowData`: json; required; when resource=database, operation=insertRow
- `table`: string; required; when resource=database, operation=updateRows
- `filters`: json; required; when resource=database, operation=updateRows
- `rowData`: json; required; when resource=database, operation=updateRows
- `table`: string; required; when resource=database, operation=upsertRow
- `rowData`: json; required; when resource=database, operation=upsertRow
- `onConflict`: string; optional; when resource=database, operation=upsertRow
- `table`: string; required; when resource=database, operation=deleteRows
- `filters`: json; required; when resource=database, operation=deleteRows
- `functionName`: string; required; when resource=database, operation=callFunction
- `args`: json; optional; when resource=database, operation=callFunction
- `bucket`: string; required; when resource=storage, operation=uploadFile
- `filePath`: string; required; when resource=storage, operation=uploadFile
- `binaryPropertyName`: string; required; when resource=storage, operation=uploadFile
- `upsert`: boolean; optional; when resource=storage, operation=uploadFile
- `bucket`: string; required; when resource=storage, operation=downloadFile
- `filePath`: string; required; when resource=storage, operation=downloadFile
- `binaryPropertyName`: string; required; when resource=storage, operation=downloadFile
- `bucket`: string; required; when resource=storage, operation=listFiles
- `folderPath`: string; optional; when resource=storage, operation=listFiles
- `limit`: number; optional; when resource=storage, operation=listFiles
- `bucket`: string; required; when resource=storage, operation=deleteFile
- `filePath`: string; required; when resource=storage, operation=deleteFile
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'supabase',
  name: 'supabase',
  type: 'supabase',
  credentials: { name: 'supabase', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii supabase node](https://culvii.com/docs/nodes/connectors/supabase/).
