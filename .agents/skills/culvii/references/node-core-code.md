# core.code

- Type ID: `core.code`
- Kind: `action`
- Credentials: not required
- Feedback mock: not required

## Props

- `code`: string; required
- `codeType`: options; optional
  - Values: `js`, `py`
- `codeParams`: object; optional
- `globalParams`: object; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'core-code',
  name: 'core.code',
  type: 'core.code',
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii core.code node](https://culvii.com/docs/nodes/core/code/).
