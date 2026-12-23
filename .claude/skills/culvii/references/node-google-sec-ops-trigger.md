# googleSecOpsTrigger

- Type ID: `googleSecOpsTrigger`
- Kind: `trigger`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `google_secops_service_account`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `pollIntervalMs`: number; required
- `overlapMinutes`: number; optional
- `ruleStatus`: options; optional
  - Values: `ACTIVE`, `ARCHIVED`, `ALL`
- `minSeverity`: options; optional
  - Values: `ANY`, `INFORMATIONAL`, `LOW`, `MEDIUM`, `HIGH`, `CRITICAL`
- `alertingOnly`: boolean; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'google-sec-ops-trigger',
  name: 'googleSecOpsTrigger',
  type: 'googleSecOpsTrigger',
  credentials: { name: 'google_secops_service_account', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii googleSecOpsTrigger node](https://culvii.com/docs/nodes/triggers/google-sec-ops-trigger/).
