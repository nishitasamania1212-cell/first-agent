# googleSecOps

- Type ID: `googleSecOps`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `google_secops_service_account`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `alert`, `detection`, `rule`, `event`, `entity`, `ingestion`
- `operation`: options; required; when resource=alert
  - Values: `searchRulesAlerts`
- `operation`: options; required; when resource=detection
  - Values: `searchByRule`, `searchCurated`
- `operation`: options; required; when resource=rule
  - Values: `list`, `get`, `listCurated`
- `operation`: options; required; when resource=event
  - Values: `udmSearch`
- `operation`: options; required; when resource=entity
  - Values: `summarize`, `findAlerts`
- `operation`: options; required; when resource=ingestion
  - Values: `stats`
- `startTime`: string; optional; when resource=alert, operation=searchRulesAlerts
- `endTime`: string; optional; when resource=alert, operation=searchRulesAlerts
- `ruleStatus`: options; optional; when resource=alert, operation=searchRulesAlerts
  - Values: `ACTIVE`, `ARCHIVED`, `ALL`
- `maxAlerts`: number; optional; when resource=alert, operation=searchRulesAlerts
- `simplify`: boolean; optional; when resource=alert, operation=searchRulesAlerts
- `ruleId`: string; required; when resource=detection, operation=searchByRule
- `alertState`: options; optional; when resource=detection, operation=searchByRule
  - Values: `ANY`, `ALERTING`, `NOT_ALERTING`
- `listBasis`: options; optional; when resource=detection, operation=searchByRule
  - Values: `DETECTION_TIME`, `CREATED_TIME`
- `startTime`: string; optional; when resource=detection, operation=searchByRule
- `endTime`: string; optional; when resource=detection, operation=searchByRule
- `pageSize`: number; optional; when resource=detection, operation=searchByRule
- `pageToken`: string; optional; when resource=detection, operation=searchByRule
- `simplify`: boolean; optional; when resource=detection, operation=searchByRule
- `ruleId`: string; required; when resource=detection, operation=searchCurated
- `alertState`: options; optional; when resource=detection, operation=searchCurated
  - Values: `ANY`, `ALERTING`, `NOT_ALERTING`
- `listBasis`: options; optional; when resource=detection, operation=searchCurated
  - Values: `DETECTION_TIME`, `CREATED_TIME`
- `startTime`: string; optional; when resource=detection, operation=searchCurated
- `endTime`: string; optional; when resource=detection, operation=searchCurated
- `pageSize`: number; optional; when resource=detection, operation=searchCurated
- `pageToken`: string; optional; when resource=detection, operation=searchCurated
- `simplify`: boolean; optional; when resource=detection, operation=searchCurated
- `view`: options; optional; when resource=rule, operation=list
  - Values: `BASIC`, `FULL`, `REVISION_METADATA_ONLY`
- `filter`: string; optional; when resource=rule, operation=list
- `pageSize`: number; optional; when resource=rule, operation=list
- `pageToken`: string; optional; when resource=rule, operation=list
- `ruleId`: string; required; when resource=rule, operation=get
- `view`: options; optional; when resource=rule, operation=get
  - Values: `BASIC`, `FULL`, `REVISION_METADATA_ONLY`
- `pageSize`: number; optional; when resource=rule, operation=listCurated
- `pageToken`: string; optional; when resource=rule, operation=listCurated
- `query`: string; required; when resource=event, operation=udmSearch
- `anchorTime`: string; optional; when resource=event, operation=udmSearch
- `windowHours`: number; optional; when resource=event, operation=udmSearch
- `startTime`: string; optional; when resource=event, operation=udmSearch
- `endTime`: string; optional; when resource=event, operation=udmSearch
- `maxEvents`: number; optional; when resource=event, operation=udmSearch
- `splitOnCap`: boolean; optional; when resource=event, operation=udmSearch
- `indicatorType`: options; optional; when resource=entity, operation=summarize
  - Values: `ASSET_IP_ADDRESS`, `HOSTNAME`, `USERNAME`, `EMAIL`, `DOMAIN_NAME`, `HASH_SHA256`, `HASH_SHA1`, `HASH_MD5`, `MAC`, `FILE_PATH`, `FIELD_PATH`, `ENTITY_ID`
- `value`: string; required; when resource=entity, operation=summarize
- `fieldPath`: string; optional; when resource=entity, operation=summarize, indicatorType=FIELD_PATH
- `startTime`: string; optional; when resource=entity, operation=summarize
- `endTime`: string; optional; when resource=entity, operation=summarize
- `returnAlerts`: boolean; optional; when resource=entity, operation=summarize
- `returnPrevalence`: boolean; optional; when resource=entity, operation=summarize
- `indicatorType`: options; optional; when resource=entity, operation=findAlerts
  - Values: `ASSET_IP_ADDRESS`, `HOSTNAME`, `USERNAME`, `EMAIL`, `DOMAIN_NAME`, `HASH_SHA256`, `HASH_SHA1`, `HASH_MD5`, `MAC`, `FILE_PATH`, `FIELD_PATH`, `ENTITY_ID`
- `value`: string; required; when resource=entity, operation=findAlerts
- `fieldPath`: string; optional; when resource=entity, operation=findAlerts, indicatorType=FIELD_PATH
- `startTime`: string; optional; when resource=entity, operation=findAlerts
- `endTime`: string; optional; when resource=entity, operation=findAlerts
- `lookbackHours`: number; optional; when resource=ingestion, operation=stats
- `filter`: string; optional; when resource=ingestion, operation=stats
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'google-sec-ops',
  name: 'googleSecOps',
  type: 'googleSecOps',
  credentials: { name: 'google_secops_service_account', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii googleSecOps node](https://culvii.com/docs/nodes/connectors/google-sec-ops/).
