# waitTimer

- Type ID: `waitTimer`
- Kind: `action`
- Credentials: not required
- Feedback mock: not required

## Props

- `resumeIn`: number; required
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'wait-timer',
  name: 'waitTimer',
  type: 'waitTimer',
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii waitTimer node](https://culvii.com/docs/nodes/core/wait-timer/).
