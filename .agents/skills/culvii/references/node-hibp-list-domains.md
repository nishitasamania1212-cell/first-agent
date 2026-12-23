# hibp.listDomains

- Type ID: `hibp.listDomains`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `hibp`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `skipDomains`: array; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'hibp-list-domains',
  name: 'hibp.listDomains',
  type: 'hibp.listDomains',
  credentials: { name: 'hibp', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii hibp.listDomains node](https://culvii.com/docs/nodes/connectors/hibp-list-domains/).
