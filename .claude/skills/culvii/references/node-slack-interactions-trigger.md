# slackInteractionsTrigger

- Type ID: `slackInteractionsTrigger`
- Kind: `trigger`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `slack_events`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `method`: string; required
- `actionId`: string; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'slack-interactions-trigger',
  name: 'slackInteractionsTrigger',
  type: 'slackInteractionsTrigger',
  credentials: { name: 'slack_events', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii slackInteractionsTrigger node](https://culvii.com/docs/nodes/triggers/slack-interactions-trigger/).
