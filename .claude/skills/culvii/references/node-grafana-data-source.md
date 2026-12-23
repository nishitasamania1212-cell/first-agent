# grafanaDataSource

- Type ID: `grafanaDataSource`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `grafana`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `datasource`
- `operation`: options; required; when resource=datasource
  - Values: `configure`, `healthCheck`, `list`
- `uid`: string; optional; when resource=datasource, operation=configure
- `name`: string; required; when resource=datasource, operation=configure
- `type`: string; required; when resource=datasource, operation=configure
- `url`: string; required; when resource=datasource, operation=configure
- `access`: options; optional; when resource=datasource, operation=configure
  - Values: `proxy`, `direct`
- `basicAuth`: boolean; optional; when resource=datasource, operation=configure
- `basicAuthUser`: string; optional; when resource=datasource, operation=configure, basicAuth=true
- `basicAuthPassword`: string; optional; when resource=datasource, operation=configure, basicAuth=true
- `jsonData`: json; optional; when resource=datasource, operation=configure
- `secureJsonData`: json; optional; when resource=datasource, operation=configure
- `uid`: string; required; when resource=datasource, operation=healthCheck
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'grafana-data-source',
  name: 'grafanaDataSource',
  type: 'grafanaDataSource',
  credentials: { name: 'grafana', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii grafanaDataSource node](https://culvii.com/docs/nodes/connectors/grafana-data-source/).
