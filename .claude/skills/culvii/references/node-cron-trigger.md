# cronTrigger

- Type ID: `cronTrigger`
- Kind: `trigger`
- Credentials: not required
- Feedback mock: not required

## Props

- `cronExpression`: string; optional
- `pollIntervalMs`: number; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'cron-trigger',
  name: 'cronTrigger',
  type: 'cronTrigger',
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii cronTrigger node](https://culvii.com/docs/nodes/triggers/cron/).
