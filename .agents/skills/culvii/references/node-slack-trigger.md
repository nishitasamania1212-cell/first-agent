# slackTrigger

- Type ID: `slackTrigger`
- Kind: `trigger`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `slack_bot`, `slack_user`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `pollIntervalMs`: number; required
- `event`: options; required
  - Values: `messagePosted`
- `channelId`: string; required
- `output`: options; optional
  - Values: `simple`, `raw`
- `filters`: object; optional
  - `userId`: string; optional
  - `textContains`: string; optional
  - `excludeBots`: boolean; optional
  - `subtype`: string; optional
- `options`: object; optional
  - `maxMessages`: number; optional
  - `includeThreadReplies`: boolean; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'slack-trigger',
  name: 'slackTrigger',
  type: 'slackTrigger',
  credentials: { name: 'slack_bot', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii slackTrigger node](https://culvii.com/docs/nodes/triggers/slack-trigger/).
