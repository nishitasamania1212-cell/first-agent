# s3

- Type ID: `s3`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `aws_s3`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `object`
- `operation`: options; required; when resource=object
  - Values: `upload`, `get`
- `bucketName`: string; required; when resource=object, operation=upload
- `objectKey`: string; required; when resource=object, operation=upload
- `binaryPropertyName`: string; required; when resource=object, operation=upload
- `skipIfNoBinaryData`: boolean; optional; when resource=object, operation=upload
- `bucketName`: string; required; when resource=object, operation=get
- `objectKey`: string; required; when resource=object, operation=get
- `binaryPropertyName`: string; required; when resource=object, operation=get
- `returnBinaryData`: boolean; optional; when resource=object, operation=get
- `generateDownloadUrl`: boolean; optional; when resource=object, operation=get
- `downloadUrlExpiresIn`: number; optional; when resource=object, operation=get, generateDownloadUrl=true
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 's3',
  name: 's3',
  type: 's3',
  credentials: { name: 'aws_s3', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii s3 node](https://culvii.com/docs/nodes/connectors/s3/).
