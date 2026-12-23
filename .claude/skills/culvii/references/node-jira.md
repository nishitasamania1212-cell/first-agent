# jira

- Type ID: `jira`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `atlassian_oauth`, `atlassian_api_token`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `issue`, `user`
- `operation`: options; required; when resource=issue
  - Values: `create`, `update`, `addComment`, `assign`, `updateStatus`, `listTransitions`, `search`
- `projectKey`: string; required; when resource=issue, operation=create
- `issueType`: string; required; when resource=issue, operation=create
- `summary`: string; required; when resource=issue, operation=create
- `description`: string; optional; when resource=issue, operation=create
- `assigneeAccountId`: string; optional; when resource=issue, operation=create
- `priority`: string; optional; when resource=issue, operation=create
- `labels`: string; optional; when resource=issue, operation=create
- `additionalFields`: json; optional; when resource=issue, operation=create
- `issueKey`: string; required; when resource=issue, operation=update
- `summary`: string; optional; when resource=issue, operation=update
- `description`: string; optional; when resource=issue, operation=update
- `priority`: string; optional; when resource=issue, operation=update
- `labels`: string; optional; when resource=issue, operation=update
- `additionalFields`: json; optional; when resource=issue, operation=update
- `notifyUsers`: boolean; optional; when resource=issue, operation=update
- `issueKey`: string; required; when resource=issue, operation=addComment
- `comment`: string; required; when resource=issue, operation=addComment
- `issueKey`: string; required; when resource=issue, operation=assign
- `accountId`: string; optional; when resource=issue, operation=assign
- `issueKey`: string; required; when resource=issue, operation=updateStatus
- `status`: string; required; when resource=issue, operation=updateStatus
- `issueKey`: string; required; when resource=issue, operation=listTransitions
- `jql`: string; required; when resource=issue, operation=search
- `fields`: string; optional; when resource=issue, operation=search
- `limit`: number; optional; when resource=issue, operation=search
- `nextPageToken`: string; optional; when resource=issue, operation=search
- `operation`: options; required; when resource=user
  - Values: `listAssignable`
- `issueKey`: string; optional; when resource=user, operation=listAssignable
- `projectKey`: string; optional; when resource=user, operation=listAssignable
- `query`: string; optional; when resource=user, operation=listAssignable
- `maxResults`: number; optional; when resource=user, operation=listAssignable
- `siteUrl`: string; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'jira',
  name: 'jira',
  type: 'jira',
  credentials: { name: 'atlassian_oauth', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii jira node](https://culvii.com/docs/nodes/connectors/jira/).
