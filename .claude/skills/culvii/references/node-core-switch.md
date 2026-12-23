# core.switch

- Type ID: `core.switch`
- Kind: `action`
- Credentials: not required
- Feedback mock: not required

## Props

- `rules`: array; required
  - `name`: string; optional
  - `value1`: boolean | dateTime | number | string; optional
  - `operation`: options; optional
    - Values: `equal`, `notEqual`, `after`, `before`, `smaller`, `smallerEqual`, `larger`, `largerEqual`, `isEmpty`, `isNotEmpty`, `contains`, `notContains`, `endsWith`, `notEndsWith`, `regex`, `notRegex`, `startsWith`, `notStartsWith`
  - `value2`: boolean | dateTime | number | string; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'core-switch',
  name: 'core.switch',
  type: 'core.switch',
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii core.switch node](https://culvii.com/docs/nodes/core/switch/).
