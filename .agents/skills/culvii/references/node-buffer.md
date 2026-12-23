# buffer

- Type ID: `buffer`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `buffer`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `post`, `channel`, `idea`, `metrics`, `account`
- `operation`: options; required; when resource=post
  - Values: `create`, `edit`, `delete`, `get`, `list`
- `operation`: options; required; when resource=channel
  - Values: `list`, `get`, `getDailyLimits`
- `operation`: options; required; when resource=idea
  - Values: `create`, `list`, `listGroups`
- `operation`: options; required; when resource=metrics
  - Values: `getAggregated`
- `operation`: options; required; when resource=account
  - Values: `get`
- `channelId`: string; required; when resource=post, operation=create
- `text`: string; optional; when resource=post, operation=create
- `mode`: options; optional; when resource=post, operation=create
  - Values: `addToQueue`, `shareNext`, `shareNow`, `customScheduled`
- `dueAt`: string; optional; when resource=post, operation=create
- `schedulingType`: options; optional; when resource=post, operation=create
  - Values: `automatic`, `notification`
- `imageUrls`: array; optional; when resource=post, operation=create
- `videoUrl`: string; optional; when resource=post, operation=create
- `imageAltText`: string; optional; when resource=post, operation=create
- `tagIds`: array; optional; when resource=post, operation=create
- `saveToDraft`: boolean; optional; when resource=post, operation=create
- `needsApproval`: boolean; optional; when resource=post, operation=create
- `postId`: string; required; when resource=post, operation=edit
- `text`: string; optional; when resource=post, operation=edit
- `mode`: options; optional; when resource=post, operation=edit
  - Values: `addToQueue`, `shareNext`, `shareNow`, `customScheduled`
- `dueAt`: string; optional; when resource=post, operation=edit
- `schedulingType`: options; optional; when resource=post, operation=edit
  - Values: `automatic`, `notification`
- `imageUrls`: array; optional; when resource=post, operation=edit
- `videoUrl`: string; optional; when resource=post, operation=edit
- `imageAltText`: string; optional; when resource=post, operation=edit
- `removeMedia`: boolean; optional; when resource=post, operation=edit
- `tagIds`: array; optional; when resource=post, operation=edit
- `saveToDraft`: boolean; optional; when resource=post, operation=edit
- `approvalChange`: options; optional; when resource=post, operation=edit
  - Values: `request`, `revert`
- `postId`: string; required; when resource=post, operation=delete
- `postId`: string; required; when resource=post, operation=get
- `organizationId`: string; required; when resource=post, operation=list
- `channelIds`: array; optional; when resource=post, operation=list
- `statuses`: checkbox; optional; when resource=post, operation=list
  - Values: `draft`, `needs_approval`, `scheduled`, `sending`, `sent`, `error`
- `sortBy`: options; optional; when resource=post, operation=list
  - Values: `dueAt`, `createdAt`
- `sortDirection`: options; optional; when resource=post, operation=list
  - Values: `asc`, `desc`
- `limit`: number; optional; when resource=post, operation=list
- `after`: string; optional; when resource=post, operation=list
- `organizationId`: string; required; when resource=channel, operation=list
- `lockedFilter`: options; optional; when resource=channel, operation=list
  - Values: `all`, `unlocked`, `locked`
- `channelId`: string; required; when resource=channel, operation=get
- `channelIds`: array; required; when resource=channel, operation=getDailyLimits
- `date`: string; optional; when resource=channel, operation=getDailyLimits
- `organizationId`: string; required; when resource=idea, operation=create
- `title`: string; optional; when resource=idea, operation=create
- `text`: string; optional; when resource=idea, operation=create
- `groupId`: string; optional; when resource=idea, operation=create
- `organizationId`: string; required; when resource=idea, operation=list
- `groupIds`: array; optional; when resource=idea, operation=list
- `groupMembership`: options; optional; when resource=idea, operation=list
  - Values: `grouped`, `ungrouped`
- `limit`: number; optional; when resource=idea, operation=list
- `after`: string; optional; when resource=idea, operation=list
- `organizationId`: string; required; when resource=idea, operation=listGroups
- `organizationId`: string; required; when resource=metrics, operation=getAggregated
- `startDateTime`: string; required; when resource=metrics, operation=getAggregated
- `endDateTime`: string; required; when resource=metrics, operation=getAggregated
- `channelIds`: array; optional; when resource=metrics, operation=getAggregated
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'buffer',
  name: 'buffer',
  type: 'buffer',
  credentials: { name: 'buffer', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii buffer node](https://culvii.com/docs/nodes/connectors/buffer/).
