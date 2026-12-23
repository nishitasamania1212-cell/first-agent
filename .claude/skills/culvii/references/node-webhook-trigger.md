# webhookTrigger

- Type ID: `webhookTrigger`
- Kind: `trigger`
- Credentials: not required
- Feedback mock: not required

## Props

- `method`: string; required
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'webhook-trigger',
  name: 'webhookTrigger',
  type: 'webhookTrigger',
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii webhookTrigger node](https://culvii.com/docs/nodes/triggers/webhook/).
