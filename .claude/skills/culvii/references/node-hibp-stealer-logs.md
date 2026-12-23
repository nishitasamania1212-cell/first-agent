# hibp.stealerLogs

- Type ID: `hibp.stealerLogs`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `hibp`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `domainList`: array; required
- `startDate`: string; optional
- `endDate`: string; optional
- `breachName`: string; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'hibp-stealer-logs',
  name: 'hibp.stealerLogs',
  type: 'hibp.stealerLogs',
  credentials: { name: 'hibp', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii hibp.stealerLogs node](https://culvii.com/docs/nodes/connectors/hibp-stealer-logs/).
