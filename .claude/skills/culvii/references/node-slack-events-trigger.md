# slackEventsTrigger

- Type ID: `slackEventsTrigger`
- Kind: `trigger`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `slack_events`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `method`: string; required
- `event`: options; optional
  - Values: `message`, `app_mention`, `reaction_added`, `all`
- `filters`: object; optional
  - `channelId`: string; optional
  - `userId`: string; optional
  - `textContains`: string; optional
  - `excludeBots`: boolean; optional
  - `threads`: options; optional
    - Values: `all`, `topLevel`, `replies`
  - `includeMessageChanges`: boolean; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'slack-events-trigger',
  name: 'slackEventsTrigger',
  type: 'slackEventsTrigger',
  credentials: { name: 'slack_events', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii slackEventsTrigger node](https://culvii.com/docs/nodes/triggers/slack-events-trigger/).
