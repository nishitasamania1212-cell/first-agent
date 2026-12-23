# googleWorkspace

- Type ID: `googleWorkspace`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `google_workspace_admin`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `user`, `userAlias`, `group`, `groupMember`, `orgUnit`
- `operation`: options; required; when resource=user
  - Values: `create`, `get`, `getAll`, `update`, `delete`, `undelete`, `signOut`
- `operation`: options; required; when resource=userAlias
  - Values: `add`, `getAll`, `delete`
- `operation`: options; required; when resource=group
  - Values: `create`, `get`, `getAll`, `update`, `delete`
- `operation`: options; required; when resource=groupMember
  - Values: `add`, `remove`, `getAll`, `hasMember`
- `operation`: options; required; when resource=orgUnit
  - Values: `create`, `get`, `getAll`, `update`, `delete`
- `primaryEmail`: string; required; when resource=user, operation=create
- `givenName`: string; required; when resource=user, operation=create
- `familyName`: string; required; when resource=user, operation=create
- `password`: string; required; when resource=user, operation=create
- `orgUnitPath`: string; optional; when resource=user, operation=create
- `changePasswordAtNextLogin`: boolean; optional; when resource=user, operation=create
- `additionalFields`: json; optional; when resource=user, operation=create
- `userKey`: string; required; when resource=user, operation=get
- `projection`: options; optional; when resource=user, operation=get
  - Values: `basic`, `custom`, `full`
- `customFieldMask`: string; required; when projection=custom, resource=user, operation=get
- `viewType`: options; optional; when resource=user, operation=get
  - Values: `admin_view`, `domain_public`
- `customer`: string; optional; when resource=user, operation=getAll
- `domain`: string; optional; when resource=user, operation=getAll
- `query`: string; optional; when resource=user, operation=getAll
- `orderBy`: options; optional; when resource=user, operation=getAll
  - Values: ``, `email`, `givenName`, `familyName`
- `sortOrder`: options; optional; when resource=user, operation=getAll
  - Values: ``, `ASCENDING`, `DESCENDING`
- `showDeleted`: boolean; optional; when resource=user, operation=getAll
- `projection`: options; optional; when resource=user, operation=getAll
  - Values: `basic`, `custom`, `full`
- `customFieldMask`: string; required; when projection=custom, resource=user, operation=getAll
- `viewType`: options; optional; when resource=user, operation=getAll
  - Values: `admin_view`, `domain_public`
- `returnAll`: boolean; optional; when resource=user, operation=getAll
- `limit`: number; optional; when returnAll=false, resource=user, operation=getAll
- `userKey`: string; required; when resource=user, operation=update
- `primaryEmail`: string; optional; when resource=user, operation=update
- `givenName`: string; optional; when resource=user, operation=update
- `familyName`: string; optional; when resource=user, operation=update
- `suspended`: options; optional; when resource=user, operation=update
  - Values: ``, `true`, `false`
- `orgUnitPath`: string; optional; when resource=user, operation=update
- `password`: string; optional; when resource=user, operation=update
- `hashFunction`: options; optional; when resource=user, operation=update
  - Values: ``, `MD5`, `SHA-1`, `crypt`
- `changePasswordAtNextLogin`: options; optional; when resource=user, operation=update
  - Values: ``, `true`, `false`
- `additionalFields`: json; optional; when resource=user, operation=update
- `userKey`: string; required; when resource=user, operation=delete
- `userKey`: string; required; when resource=user, operation=undelete
- `orgUnitPath`: string; optional; when resource=user, operation=undelete
- `userKey`: string; required; when resource=user, operation=signOut
- `userKey`: string; required; when resource=userAlias, operation=add
- `alias`: string; required; when resource=userAlias, operation=add
- `userKey`: string; required; when resource=userAlias, operation=getAll
- `userKey`: string; required; when resource=userAlias, operation=delete
- `alias`: string; required; when resource=userAlias, operation=delete
- `email`: string; required; when resource=group, operation=create
- `name`: string; optional; when resource=group, operation=create
- `groupDescription`: string; optional; when resource=group, operation=create
- `additionalFields`: json; optional; when resource=group, operation=create
- `groupKey`: string; required; when resource=group, operation=get
- `customer`: string; optional; when resource=group, operation=getAll
- `domain`: string; optional; when resource=group, operation=getAll
- `userKey`: string; optional; when resource=group, operation=getAll
- `query`: string; optional; when resource=group, operation=getAll
- `returnAll`: boolean; optional; when resource=group, operation=getAll
- `limit`: number; optional; when returnAll=false, resource=group, operation=getAll
- `groupKey`: string; required; when resource=group, operation=update
- `email`: string; optional; when resource=group, operation=update
- `name`: string; optional; when resource=group, operation=update
- `groupDescription`: string; optional; when resource=group, operation=update
- `additionalFields`: json; optional; when resource=group, operation=update
- `groupKey`: string; required; when resource=group, operation=delete
- `groupKey`: string; required; when resource=groupMember, operation=add
- `email`: string; required; when resource=groupMember, operation=add
- `role`: options; optional; when resource=groupMember, operation=add
  - Values: `MEMBER`, `MANAGER`, `OWNER`
- `groupKey`: string; required; when resource=groupMember, operation=remove
- `memberKey`: string; required; when resource=groupMember, operation=remove
- `groupKey`: string; required; when resource=groupMember, operation=getAll
- `roles`: checkbox; optional; when resource=groupMember, operation=getAll
  - Values: `OWNER`, `MANAGER`, `MEMBER`
- `includeDerivedMembership`: boolean; optional; when resource=groupMember, operation=getAll
- `returnAll`: boolean; optional; when resource=groupMember, operation=getAll
- `limit`: number; optional; when returnAll=false, resource=groupMember, operation=getAll
- `groupKey`: string; required; when resource=groupMember, operation=hasMember
- `memberKey`: string; required; when resource=groupMember, operation=hasMember
- `customerId`: string; optional; when resource=orgUnit, operation=create
- `name`: string; required; when resource=orgUnit, operation=create
- `parentOrgUnitPath`: string; optional; when resource=orgUnit, operation=create
- `orgUnitDescription`: string; optional; when resource=orgUnit, operation=create
- `additionalFields`: json; optional; when resource=orgUnit, operation=create
- `customerId`: string; optional; when resource=orgUnit, operation=get
- `orgUnitPath`: string; required; when resource=orgUnit, operation=get
- `customerId`: string; optional; when resource=orgUnit, operation=getAll
- `listType`: options; optional; when resource=orgUnit, operation=getAll
  - Values: `children`, `all`, `allIncludingParent`
- `orgUnitPath`: string; optional; when resource=orgUnit, operation=getAll
- `customerId`: string; optional; when resource=orgUnit, operation=update
- `orgUnitPath`: string; required; when resource=orgUnit, operation=update
- `name`: string; optional; when resource=orgUnit, operation=update
- `parentOrgUnitPath`: string; optional; when resource=orgUnit, operation=update
- `orgUnitDescription`: string; optional; when resource=orgUnit, operation=update
- `additionalFields`: json; optional; when resource=orgUnit, operation=update
- `customerId`: string; optional; when resource=orgUnit, operation=delete
- `orgUnitPath`: string; required; when resource=orgUnit, operation=delete
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'google-workspace',
  name: 'googleWorkspace',
  type: 'googleWorkspace',
  credentials: { name: 'google_workspace_admin', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii googleWorkspace node](https://culvii.com/docs/nodes/connectors/google-workspace/).
