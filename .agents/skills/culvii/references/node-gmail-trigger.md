# gmailTrigger

- Type ID: `gmailTrigger`
- Kind: `trigger`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `gmail`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `pollIntervalMs`: number; required
- `event`: options; required
  - Values: `messageReceived`
- `output`: options; optional
  - Values: `simple`, `raw`, `fields`
- `fields`: checkbox; required; when output=fields
  - Values: `id`, `threadId`, `labelIds`, `snippet`, `historyId`, `internalDate`, `payload`, `sizeEstimate`, `raw`, `classificationLabelValues`
- `includeAttachments`: boolean; optional
- `filters`: object; optional
  - `readStatus`: options; optional
    - Values: `both`, `unread`, `read`
  - `sender`: string; optional
  - `subjectContains`: string; optional
  - `hasAttachment`: boolean; optional
  - `label`: string; optional
- `options`: object; optional
  - `markAsRead`: boolean; optional
  - `maxEmails`: number; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'gmail-trigger',
  name: 'gmailTrigger',
  type: 'gmailTrigger',
  credentials: { name: 'gmail', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii gmailTrigger node](https://culvii.com/docs/nodes/triggers/gmail-trigger/).
