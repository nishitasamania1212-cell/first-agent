# manualTrigger

- Type ID: `manualTrigger`
- Kind: `trigger`
- Credentials: not required
- Feedback mock: not required

## Props

- `payloadSchema`: array; optional
  - `key`: string; required
  - `type`: options; required
    - Values: `string`, `number`, `boolean`, `dateTime`, `options`, `json`, `file`
  - `displayName`: string; required
  - `required`: boolean; optional
  - `default`: string | number | boolean; optional; when type=string|dateTime|options|json
  - `description`: string; optional
  - `minLength`: number; optional; when type=string
  - `min`: number; optional; when type=number
  - `max`: number; optional; when type=number
  - `options`: array; optional; when type=options
    - `name`: string; required
    - `value`: string; required
  - `accept`: string; optional; when type=file
  - `maxSizeMb`: number; optional; when type=file
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'manual-trigger',
  name: 'manualTrigger',
  type: 'manualTrigger',
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii manualTrigger node](https://culvii.com/docs/nodes/triggers/manual/).
