# core.if

- Type ID: `core.if`
- Kind: `action`
- Credentials: not required
- Feedback mock: not required

## Props

- `conditions`: array; required
  - `value1`: boolean | dateTime | number | string; optional
  - `operation`: options; optional
    - Values: `equal`, `notEqual`, `after`, `before`, `smaller`, `smallerEqual`, `larger`, `largerEqual`, `isEmpty`, `isNotEmpty`, `contains`, `notContains`, `endsWith`, `notEndsWith`, `regex`, `notRegex`, `startsWith`, `notStartsWith`
  - `value2`: boolean | dateTime | number | string; optional
- `combineOperation`: options; required
  - Values: `all`, `any`
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'core-if',
  name: 'core.if',
  type: 'core.if',
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii core.if node](https://culvii.com/docs/nodes/core/if/).
