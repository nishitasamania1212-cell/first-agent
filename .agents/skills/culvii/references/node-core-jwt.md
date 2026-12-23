# core.jwt

- Type ID: `core.jwt`
- Kind: `action`
- Credentials: not required
- Feedback mock: not required

## Props

- `operation`: options; required
  - Values: `sign`, `verify`
- `payload`: object; optional; when operation=sign
- `token`: string; optional; when operation=verify
- `secret`: string; required
- `expiresIn`: string; optional; when operation=sign
- `issuer`: string; optional
- `audience`: string; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'core-jwt',
  name: 'core.jwt',
  type: 'core.jwt',
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii core.jwt node](https://culvii.com/docs/nodes/core/jwt/).
