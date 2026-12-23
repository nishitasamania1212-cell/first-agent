# githubWebhookTrigger

- Type ID: `githubWebhookTrigger`
- Kind: `trigger`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `github_webhook`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `method`: string; required
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'github-webhook-trigger',
  name: 'githubWebhookTrigger',
  type: 'githubWebhookTrigger',
  credentials: { name: 'github_webhook', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii githubWebhookTrigger node](https://culvii.com/docs/nodes/triggers/github-trigger/).
