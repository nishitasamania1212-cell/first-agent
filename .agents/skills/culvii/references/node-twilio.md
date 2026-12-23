# twilio

- Type ID: `twilio`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `twilio`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; optional
  - Values: `call`
- `operation`: options; optional; when resource=call
  - Values: `makeCall`
- `fromNumber`: string; required; when resource=call, operation=makeCall
- `toNumber`: string; required; when resource=call, operation=makeCall
- `sayList`: array; required; when resource=call, operation=makeCall
- `noResponseSayList`: array; optional; when resource=call, operation=makeCall
- `positiveResponseSayList`: array; optional; when resource=call, operation=makeCall
- `negativeResponseSayList`: array; optional; when resource=call, operation=makeCall
- `positiveResponse`: number; required; when resource=call, operation=makeCall
- `speechRate`: string; optional; when resource=call, operation=makeCall
- `record`: boolean; optional; when resource=call, operation=makeCall
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'twilio',
  name: 'twilio',
  type: 'twilio',
  credentials: { name: 'twilio', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii twilio node](https://culvii.com/docs/nodes/connectors/twilio/).
