# microsoftOutlookTrigger

- Type ID: `microsoftOutlookTrigger`
- Kind: `trigger`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `microsoft_outlook`, `microsoft_graph_app`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `mailbox`: string; optional
- `pollIntervalMs`: number; required
- `event`: options; required
  - Values: `messageReceived`
- `output`: options; optional
  - Values: `simple`, `raw`, `fields`
- `fields`: checkbox; required; when output=fields
  - Values: `bccRecipients`, `body`, `bodyPreview`, `categories`, `ccRecipients`, `changeKey`, `conversationId`, `createdDateTime`, `flag`, `from`, `hasAttachments`, `importance`, `inferenceClassification`, `internetMessageId`, `isDeliveryReceiptRequested`, `isDraft`, `isRead`, `isReadReceiptRequested`, `lastModifiedDateTime`, `parentFolderId`, `receivedDateTime`, `replyTo`, `sender`, `sentDateTime`, `subject`, `toRecipients`, `webLink`
- `filters`: object; optional
  - `onlyUnread`: boolean; optional
  - `sender`: string; optional
  - `subjectContains`: string; optional
  - `folder`: string; optional
- `options`: object; optional
  - `markAsRead`: boolean; optional
  - `maxEmails`: number; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'microsoft-outlook-trigger',
  name: 'microsoftOutlookTrigger',
  type: 'microsoftOutlookTrigger',
  credentials: { name: 'microsoft_outlook', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii microsoftOutlookTrigger node](https://culvii.com/docs/nodes/triggers/outlook-trigger/).
