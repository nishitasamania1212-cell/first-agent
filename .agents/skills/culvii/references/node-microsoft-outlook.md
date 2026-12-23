# microsoftOutlook

- Type ID: `microsoftOutlook`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `microsoft_outlook`, `microsoft_graph_app`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; optional
  - Values: `message`
- `mailbox`: string; optional
- `operation`: options; optional; when resource=message
  - Values: `send`, `readAll`
- `toRecipients`: string; required; when resource=message, operation=send
- `subject`: string; optional; when resource=message, operation=send
- `bodyContent`: string; optional; when resource=message, operation=send
- `additionalFields`: object; optional; when resource=message, operation=send
  - `bccRecipients`: string; optional
  - `ccRecipients`: string; optional
  - `bodyContentType`: options; optional
    - Values: `html`, `Text`
  - `replyTo`: string; optional
  - `saveToSentItems`: boolean; optional
- `output`: options; optional; when resource=message, operation=readAll
  - Values: `simple`, `raw`, `fields`
- `limit`: number; required; when resource=message, operation=readAll
- `fields`: checkbox; required; when output=fields, resource=message, operation=readAll
  - Values: `bccRecipients`, `body`, `bodyPreview`, `categories`, `ccRecipients`, `changeKey`, `conversationId`, `createdDateTime`, `flag`, `from`, `hasAttachments`, `importance`, `inferenceClassification`, `internetMessageId`, `isDeliveryReceiptRequested`, `isDraft`, `isRead`, `isReadReceiptRequested`, `lastModifiedDateTime`, `parentFolderId`, `receivedDateTime`, `replyTo`, `sender`, `sentDateTime`, `subject`, `toRecipients`, `webLink`
- `folder`: string; optional; when resource=message, operation=readAll
- `userFilters`: object; optional; when resource=message, operation=readAll
  - `filterBy`: options; optional
    - Values: `filters`, `search`
  - `search`: string; optional; when filterBy=search
  - `filters`: object; optional; when filterBy=filters
    - `readStatus`: options; optional
      - Values: `both`, `unread`, `read`
    - `receivedAfter`: dateTime; optional
    - `receivedBefore`: dateTime; optional
    - `sender`: string; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'microsoft-outlook',
  name: 'microsoftOutlook',
  type: 'microsoftOutlook',
  credentials: { name: 'microsoft_outlook', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii microsoftOutlook node](https://culvii.com/docs/nodes/connectors/outlook/).
