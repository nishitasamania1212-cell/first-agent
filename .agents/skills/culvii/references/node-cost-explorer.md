# costExplorer

- Type ID: `costExplorer`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `aws_cost_explorer`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `costAndUsage`
- `operation`: options; required; when resource=costAndUsage
  - Values: `get`
- `dateRange`: options; required; when resource=costAndUsage, operation=get
  - Values: `yesterday`, `last7Days`, `last30Days`, `monthToDate`, `lastMonth`, `custom`
- `startDate`: string; required; when resource=costAndUsage, operation=get, dateRange=custom
- `endDate`: string; required; when resource=costAndUsage, operation=get, dateRange=custom
- `granularity`: options; required; when resource=costAndUsage, operation=get
  - Values: `DAILY`, `MONTHLY`
- `metric`: options; required; when resource=costAndUsage, operation=get
  - Values: `NetUnblendedCost`, `NetAmortizedCost`, `UnblendedCost`, `BlendedCost`, `AmortizedCost`
- `groupBy`: json; optional; when resource=costAndUsage, operation=get
- `services`: json; optional; when resource=costAndUsage, operation=get
- `accountIds`: json; optional; when resource=costAndUsage, operation=get
- `filterExpression`: json; optional; when resource=costAndUsage, operation=get
- `outputFormat`: options; required; when resource=costAndUsage, operation=get
  - Values: `simple`, `raw`
- `limit`: number; optional; when resource=costAndUsage, operation=get
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'cost-explorer',
  name: 'costExplorer',
  type: 'costExplorer',
  credentials: { name: 'aws_cost_explorer', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii costExplorer node](https://culvii.com/docs/nodes/connectors/cost-explorer/).
