# Integration selection

Use this flow whenever an agent model or workflow node requires a Culvii credential ID.

1. After authentication and tenant selection, run `culvii integration list --json` in the user's project.
2. Use only a connected integration whose provider, platform scope, and OAuth scopes cover the requested operation. The command returns each usable `credentialId` and the active tenant/environment's `addUrl`.
3. If exactly one integration matches, use its `credentialId` directly in the authored resource without asking the user to copy it.
4. If several match, ask one in-run selectable question. Label each option with its integration name, provider, and scope; retain the option-to-`credentialId` mapping internally.
5. If none match, show the exact `addUrl` returned by the command on its own line as `🟨 **Integration URL:** \`<addUrl>\`` and ask the user to add or connect the integration. The yellow marker is portable; do not emit raw ANSI color codes because structured question dialogs control their own text colors. Keep the current agent run open. After the user confirms completion, rerun `culvii integration list --json` and continue from its real output.

Never ask the user to find, copy, or paste a credential ID. Never invent one. A tenant-scoped integration applies tenant-wide; an environment-scoped integration applies only to its environment. Treat `connected: false` or insufficient OAuth scopes as unusable and explain what must be connected or authorized at the displayed URL.

Users can run `culvii integration list` themselves for a readable table or add `--json` for machine-readable output. See [the generated CLI reference](cli-reference.md) for current flags.

## Generic HTTP credentials

Use these only when no dedicated node covers the operation. Check [nodes-index.md](nodes-index.md) first: for example, `microsoftEntra` handles revoking sessions and disabling or enabling users, and `jira` handles issues. Otherwise call the API with `core.http` and an optional `credentials: { name, id }`. Here `name` is the credential type below and must match the stored credential's provider. Select the `id` through the integration flow above, like any other credential.

| `name` | What it sends | Stored fields |
| --- | --- | --- |
| `http_basic_auth` | `Authorization: Basic …` | `username`, `password` |
| `http_bearer_token` | `Authorization: Bearer <token>` | `token` |
| `http_header_auth` | one header, e.g. `X-API-Key: <key>` or `Authorization: SSWS <token>` | `headerName`, `headerValue` |
| `http_query_auth` | one query parameter, e.g. `?api_key=<key>` | `paramName`, `paramValue` |
| `http_custom_auth` | several headers and/or query parameters | `headers`, `queryParams` (JSON objects) |
| `http_oauth2_client_credentials` | fetches and caches a client-credentials token, sends it as Bearer | `tokenUrl`, `clientId`, `clientSecret`, optional `scope`, `audience`, `clientAuthentication` (`body` default, or `header`) |

Every type may also store `allowedDomains` and `verifySsl`:

- `allowedDomains` is a comma-separated list such as `api.example.com, *.okta.com`. The step fails before sending if the URL's host is not listed.
- `verifySsl: false` accepts self-signed certificates.

A credentialed request never follows a redirect to a different host unless that host is in `allowedDomains`.

```ts
new Step({
  id: 'okta-suspend-user',
  name: 'Okta Suspend User',
  type: 'core.http',
  credentials: { name: 'http_header_auth', id: 'credential-id' },
  params: {
    method: 'POST',
    url: "https://{{ $('Alert').json.oktaDomain }}/api/v1/users/{{ $('Alert').json.userId }}/lifecycle/suspend",
  },
});
```

When an API first exchanges a login for a short-lived token, use two steps. For example, the Wazuh manager API: `POST /security/user/authenticate` with an `http_basic_auth` credential, then call the API with `authentication: 'bearerToken'` and `bearerToken: "={{ $('Wazuh Login').json.body.data.token }}"`. The token then appears in that step's execution output, so prefer a long-lived credential type whenever the API offers one.

If the user hasn't stored a matching HTTP credential, treat it like a missing integration: show the add URL and wait. Never fall back to writing the secret into the step.
