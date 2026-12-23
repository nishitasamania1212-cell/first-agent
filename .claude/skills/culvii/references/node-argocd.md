# argocd

- Type ID: `argocd`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `argocd`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `application`, `project`
- `operation`: options; required; when resource=application
  - Values: `getApplication`, `syncApplication`, `listApplications`, `getResourceTree`
- `operation`: options; required; when resource=project
  - Values: `listProjects`
- `applicationName`: string; required; when resource=application, operation=getApplication
- `refresh`: options; optional; when resource=application, operation=getApplication
  - Values: ``, `normal`, `hard`
- `applicationName`: string; required; when resource=application, operation=syncApplication
- `revision`: string; optional; when resource=application, operation=syncApplication
- `prune`: boolean; optional; when resource=application, operation=syncApplication
- `dryRun`: boolean; optional; when resource=application, operation=syncApplication
- `strategy`: options; optional; when resource=application, operation=syncApplication
  - Values: `hook`, `apply`
- `force`: boolean; optional; when resource=application, operation=syncApplication, strategy=apply
- `project`: string; optional; when resource=application, operation=listApplications
- `applicationName`: string; required; when resource=application, operation=getResourceTree
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'argocd',
  name: 'argocd',
  type: 'argocd',
  credentials: { name: 'argocd', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii argocd node](https://culvii.com/docs/nodes/connectors/argocd/).
