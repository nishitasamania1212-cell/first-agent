# linkedin

- Type ID: `linkedin`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `linkedin`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `post`, `profile`
- `operation`: options; required; when resource=post
  - Values: `create`, `delete`
- `operation`: options; required; when resource=profile
  - Values: `get`
- `text`: string; required; when resource=post, operation=create
- `textFormat`: options; optional; when resource=post, operation=create
  - Values: `plain`, `littleText`
- `visibility`: options; optional; when resource=post, operation=create
  - Values: `PUBLIC`, `CONNECTIONS`, `LOGGED_IN`
- `articleUrl`: string; optional; when resource=post, operation=create
- `articleTitle`: string; optional; when resource=post, operation=create
- `articleDescription`: string; optional; when resource=post, operation=create
- `imageBinaryProperty`: string; optional; when resource=post, operation=create
- `imageAltText`: string; optional; when resource=post, operation=create
- `disableReshare`: boolean; optional; when resource=post, operation=create
- `postId`: string; required; when resource=post, operation=delete
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'linkedin',
  name: 'linkedin',
  type: 'linkedin',
  credentials: { name: 'linkedin', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii linkedin node](https://culvii.com/docs/nodes/connectors/linkedin/).
