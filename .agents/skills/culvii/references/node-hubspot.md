# hubspot

- Type ID: `hubspot`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `hubspot`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `contact`, `company`, `deal`, `ticket`, `note`, `association`, `owner`, `property`
- `operation`: options; required; when resource=contact
  - Values: `get`, `create`, `update`, `search`
- `operation`: options; required; when resource=company
  - Values: `get`, `create`, `update`, `search`
- `operation`: options; required; when resource=deal
  - Values: `get`, `create`, `update`, `search`
- `operation`: options; required; when resource=ticket
  - Values: `get`, `create`, `update`, `search`
- `operation`: options; required; when resource=note
  - Values: `create`
- `operation`: options; required; when resource=association
  - Values: `create`, `list`
- `operation`: options; required; when resource=owner
  - Values: `list`
- `operation`: options; required; when resource=property
  - Values: `list`
- `contactId`: string; required; when resource=contact, operation=get
- `idProperty`: string; optional; when resource=contact, operation=get
- `returnProperties`: array; optional; when resource=contact, operation=get
- `withAssociations`: array; optional; when resource=contact, operation=get
- `email`: string; optional; when resource=contact, operation=create
- `firstName`: string; optional; when resource=contact, operation=create
- `lastName`: string; optional; when resource=contact, operation=create
- `phone`: string; optional; when resource=contact, operation=create
- `companyName`: string; optional; when resource=contact, operation=create
- `jobTitle`: string; optional; when resource=contact, operation=create
- `ownerId`: string; optional; when resource=contact, operation=create
- `otherProperties`: json; optional; when resource=contact, operation=create
- `associateWith`: json; optional; when resource=contact, operation=create
- `contactId`: string; required; when resource=contact, operation=update
- `idProperty`: string; optional; when resource=contact, operation=update
- `email`: string; optional; when resource=contact, operation=update
- `firstName`: string; optional; when resource=contact, operation=update
- `lastName`: string; optional; when resource=contact, operation=update
- `phone`: string; optional; when resource=contact, operation=update
- `companyName`: string; optional; when resource=contact, operation=update
- `jobTitle`: string; optional; when resource=contact, operation=update
- `ownerId`: string; optional; when resource=contact, operation=update
- `otherProperties`: json; optional; when resource=contact, operation=update
- `query`: string; optional; when resource=contact, operation=search
- `filterGroups`: json; optional; when resource=contact, operation=search
- `sortBy`: string; optional; when resource=contact, operation=search
- `sortDirection`: options; optional; when resource=contact, operation=search
  - Values: `DESCENDING`, `ASCENDING`
- `returnProperties`: array; optional; when resource=contact, operation=search
- `limit`: number; optional; when resource=contact, operation=search
- `after`: string; optional; when resource=contact, operation=search
- `companyId`: string; required; when resource=company, operation=get
- `idProperty`: string; optional; when resource=company, operation=get
- `returnProperties`: array; optional; when resource=company, operation=get
- `withAssociations`: array; optional; when resource=company, operation=get
- `name`: string; optional; when resource=company, operation=create
- `domain`: string; optional; when resource=company, operation=create
- `phone`: string; optional; when resource=company, operation=create
- `city`: string; optional; when resource=company, operation=create
- `country`: string; optional; when resource=company, operation=create
- `ownerId`: string; optional; when resource=company, operation=create
- `otherProperties`: json; optional; when resource=company, operation=create
- `associateWith`: json; optional; when resource=company, operation=create
- `companyId`: string; required; when resource=company, operation=update
- `idProperty`: string; optional; when resource=company, operation=update
- `name`: string; optional; when resource=company, operation=update
- `domain`: string; optional; when resource=company, operation=update
- `phone`: string; optional; when resource=company, operation=update
- `city`: string; optional; when resource=company, operation=update
- `country`: string; optional; when resource=company, operation=update
- `ownerId`: string; optional; when resource=company, operation=update
- `otherProperties`: json; optional; when resource=company, operation=update
- `query`: string; optional; when resource=company, operation=search
- `filterGroups`: json; optional; when resource=company, operation=search
- `sortBy`: string; optional; when resource=company, operation=search
- `sortDirection`: options; optional; when resource=company, operation=search
  - Values: `DESCENDING`, `ASCENDING`
- `returnProperties`: array; optional; when resource=company, operation=search
- `limit`: number; optional; when resource=company, operation=search
- `after`: string; optional; when resource=company, operation=search
- `dealId`: string; required; when resource=deal, operation=get
- `idProperty`: string; optional; when resource=deal, operation=get
- `returnProperties`: array; optional; when resource=deal, operation=get
- `withAssociations`: array; optional; when resource=deal, operation=get
- `dealName`: string; required; when resource=deal, operation=create
- `dealStage`: string; required; when resource=deal, operation=create
- `pipeline`: string; optional; when resource=deal, operation=create
- `amount`: string; optional; when resource=deal, operation=create
- `closeDate`: string; optional; when resource=deal, operation=create
- `ownerId`: string; optional; when resource=deal, operation=create
- `otherProperties`: json; optional; when resource=deal, operation=create
- `associateWith`: json; optional; when resource=deal, operation=create
- `dealId`: string; required; when resource=deal, operation=update
- `idProperty`: string; optional; when resource=deal, operation=update
- `dealName`: string; optional; when resource=deal, operation=update
- `dealStage`: string; optional; when resource=deal, operation=update
- `pipeline`: string; optional; when resource=deal, operation=update
- `amount`: string; optional; when resource=deal, operation=update
- `closeDate`: string; optional; when resource=deal, operation=update
- `ownerId`: string; optional; when resource=deal, operation=update
- `otherProperties`: json; optional; when resource=deal, operation=update
- `query`: string; optional; when resource=deal, operation=search
- `filterGroups`: json; optional; when resource=deal, operation=search
- `sortBy`: string; optional; when resource=deal, operation=search
- `sortDirection`: options; optional; when resource=deal, operation=search
  - Values: `DESCENDING`, `ASCENDING`
- `returnProperties`: array; optional; when resource=deal, operation=search
- `limit`: number; optional; when resource=deal, operation=search
- `after`: string; optional; when resource=deal, operation=search
- `ticketId`: string; required; when resource=ticket, operation=get
- `idProperty`: string; optional; when resource=ticket, operation=get
- `returnProperties`: array; optional; when resource=ticket, operation=get
- `withAssociations`: array; optional; when resource=ticket, operation=get
- `subject`: string; required; when resource=ticket, operation=create
- `content`: string; optional; when resource=ticket, operation=create
- `pipeline`: string; optional; when resource=ticket, operation=create
- `pipelineStage`: string; required; when resource=ticket, operation=create
- `priority`: options; optional; when resource=ticket, operation=create
  - Values: `LOW`, `MEDIUM`, `HIGH`
- `ownerId`: string; optional; when resource=ticket, operation=create
- `otherProperties`: json; optional; when resource=ticket, operation=create
- `associateWith`: json; optional; when resource=ticket, operation=create
- `ticketId`: string; required; when resource=ticket, operation=update
- `idProperty`: string; optional; when resource=ticket, operation=update
- `subject`: string; optional; when resource=ticket, operation=update
- `content`: string; optional; when resource=ticket, operation=update
- `pipeline`: string; optional; when resource=ticket, operation=update
- `pipelineStage`: string; optional; when resource=ticket, operation=update
- `priority`: options; optional; when resource=ticket, operation=update
  - Values: `LOW`, `MEDIUM`, `HIGH`
- `ownerId`: string; optional; when resource=ticket, operation=update
- `otherProperties`: json; optional; when resource=ticket, operation=update
- `query`: string; optional; when resource=ticket, operation=search
- `filterGroups`: json; optional; when resource=ticket, operation=search
- `sortBy`: string; optional; when resource=ticket, operation=search
- `sortDirection`: options; optional; when resource=ticket, operation=search
  - Values: `DESCENDING`, `ASCENDING`
- `returnProperties`: array; optional; when resource=ticket, operation=search
- `limit`: number; optional; when resource=ticket, operation=search
- `after`: string; optional; when resource=ticket, operation=search
- `noteBody`: string; required; when resource=note, operation=create
- `contactIds`: array; optional; when resource=note, operation=create
- `companyIds`: array; optional; when resource=note, operation=create
- `dealIds`: array; optional; when resource=note, operation=create
- `ticketIds`: array; optional; when resource=note, operation=create
- `timestamp`: string; optional; when resource=note, operation=create
- `ownerId`: string; optional; when resource=note, operation=create
- `fromObjectType`: string; required; when resource=association, operation=create
- `fromObjectId`: string; required; when resource=association, operation=create
- `toObjectType`: string; required; when resource=association, operation=create
- `toObjectId`: string; required; when resource=association, operation=create
- `associationTypeId`: number; optional; when resource=association, operation=create
- `associationCategory`: options; optional; when resource=association, operation=create
  - Values: `HUBSPOT_DEFINED`, `USER_DEFINED`, `INTEGRATOR_DEFINED`, `WORK`
- `fromObjectType`: string; required; when resource=association, operation=list
- `fromObjectId`: string; required; when resource=association, operation=list
- `toObjectType`: string; required; when resource=association, operation=list
- `limit`: number; optional; when resource=association, operation=list
- `after`: string; optional; when resource=association, operation=list
- `email`: string; optional; when resource=owner, operation=list
- `archived`: boolean; optional; when resource=owner, operation=list
- `limit`: number; optional; when resource=owner, operation=list
- `after`: string; optional; when resource=owner, operation=list
- `objectType`: string; required; when resource=property, operation=list
- `archived`: boolean; optional; when resource=property, operation=list
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'hubspot',
  name: 'hubspot',
  type: 'hubspot',
  credentials: { name: 'hubspot', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii hubspot node](https://culvii.com/docs/nodes/connectors/hubspot/).
