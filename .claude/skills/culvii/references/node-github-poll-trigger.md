# githubPollTrigger

- Type ID: `githubPollTrigger`
- Kind: `trigger`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `github`, `github_oauth`, `github_app`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `pollIntervalMs`: number; required
- `owner`: string; required
- `repo`: string; required
- `watch`: options; required
  - Values: `pullRequest`, `issue`
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'github-poll-trigger',
  name: 'githubPollTrigger',
  type: 'githubPollTrigger',
  credentials: { name: 'github', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii githubPollTrigger node](https://culvii.com/docs/nodes/triggers/github-trigger/).
