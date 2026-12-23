# Agents

Authored agents belong to an organization and environment. Create an agent with `new MultiAgentEngine(primaryConfig)`. A primary agent requires `id`, `name`, `role: 'primary'`, `systemPrompt`, and `model`. Include a useful `description`.

Create models with `createAgentModelConfigFromRef('<provider>/<model>', '<credential-id>', options?)`. Supported built-in provider prefixes are `anthropic`, `openai`, `gemini`, `vertexai`, and `google-vertex`. Only models enabled in the platform model catalog are supported. Run `culvii model list --env <env> --json` to get the enabled `<provider>/<model>` refs, together with the credential IDs usable in that environment that can call them; never guess model IDs or use a credential listed under `excludedCredentials`. If it lists nothing, show the user `culvii model list --all --env <env>` and ask them to connect a credential for one of those providers; `culvii dev`, `culvii deploy`, and runtime execution reject unconfigured or disabled models. A credential ID is required; never use an API key as the ID.

```ts
const MODEL = createAgentModelConfigFromRef('anthropic/claude-sonnet-4-5', 'credential-uuid');
const agent = new MultiAgentEngine({
  id: 'support-agent',
  name: 'Support Agent',
  role: 'primary',
  description: 'Resolves support requests.',
  systemPrompt: 'Solve the request using your configured tools.',
  model: MODEL,
});
```

Context-window capacity and maximum output token limits are platform controlled,
not agent authored. There is no default context window: every supported model
uses the context window and output token limits configured for it in the
platform model catalog. The platform includes the current user prompt when
deciding whether older session turns must be compacted.

Primary agents support `maxIterations` (default 50) and `maxToolCalls` (default 100) to bound autonomous execution. These limits apply to the entire session
turn.

Test tools (`list_files`, `read_file`, `search_text`, `write_file`, `apply_patch`, `move_file`, `delete_file`, `attach_output_file`, `exec_process`, `web_fetch`, and `git`) follow top-level `permissions.default`. Only tools with an explicit rule or `'*'` rule are available. Workflow binary inputs are staged read-only in the test workspace under `.culvii/inputs/workflow/<fileId>/<fileName>` (and user message uploads under `.culvii/inputs/uploads/<fileId>/<fileName>`); reading them requires `list_files`/`read_file` permissions, and attaching output artifacts requires `write_file` and `attach_output_file` permissions. Root `tools` contains only configured workflow tools.

Integration tools require explicit permission in `permissions.integrations` as an array of `{ name, credentialId, permissions }` objects (`AgentIntegrationConfig[]`). Supported integration providers include `apollo`, `argocd`, `buffer`, `clickupDoc`, `clickupTicket`, `confluence`, `github`, `gmail`, `googleCalendar`, `googleDocs`, `grafanaDashboard`, `grafanaDataSource`, `grafanaQuery`, `hubspot`, `jira`, `linkedin`, `microsoftOutlook`, `prometheus`, `slack`, and `supabase`.

`permissions` maps `'*'`, `'<resource>'`, or `'<resource>.<operation>'` to `'approve' | 'ask' | 'deny'` (longest matching path wins). Workflow-only connectors (`s3`, `costExplorer`, `microsoftSharepoint`, `elasticsearch`, `twilio`, `kubernetes`, `hibp.listDomains`, `hibp.stealerLogs`, `onionsearch`) must be wrapped with `defineWorkflowTool()`.

Workflow tools belong in root `tools` and are created with `defineWorkflowTool({ name, description, workflowId, triggerNodeName?, inputSchema? })`. Omit `tools` when there are no tools. `workflowId` references a local workflow resource ID, not a display name.

Test sessions run on the platform's single `default` test image (`metadata.runtimeDetails.testProfile` defaults to `'default'` and only `'default'` is supported).

Configure `networking` (primary agent only) as `{ type: 'limited', allow_package_managers?: boolean, allowed_hosts?: string[] }` (defaults to `allow_package_managers: false, allowed_hosts: []`, where `allowed_hosts` are exact public bare hostnames) or `{ type: 'unrestricted' }`. Test tools (`web_fetch`, `exec_process`, and `git`) run inside the agent test and use this networking policy: under `limited` networking, any website domain fetched or scraped with `web_fetch` must be listed in `allowed_hosts`; `allow_package_managers: true` only unlocks built-in package registries and Git hosts (npm, Yarn, Node.js, PyPI, crates.io, Go, Maven/Gradle, RubyGems, Packagist, Debian/Ubuntu apt, GitHub, GitLab, Bitbucket), so downloading a package, binary, or file from any other domain via `exec_process` (or using `git` against another host, or when `allow_package_managers` is `false`) also requires adding that bare hostname to `allowed_hosts`. Integration tools (`permissions.integrations`), workflow tools (`defineWorkflowTool`), and session-start `skills` downloads run on the platform outside the test and do not use `metadata.runtimeDetails.networking`.

Configure `skills` (primary agent only) as an array of GitHub skill objects `[{ type: 'github_repository', url, source, credentialId, ref?, fallback_paths? }]` mounted under `/skills/<repo-name>` at session start and read on demand via `read_skill`.

```ts
metadata: {
  runtimeDetails: {
    networking: { type: 'limited', allow_package_managers: true },
    skills: [{
      type: 'github_repository',
      url: 'https://github.com/org/repo',
      source: 'skills/review',
      credentialId: 'github-credential-id',
    }],
  },
},
```

Test tools use top-level platform-enforced permissions. Missing entries are
unavailable; exact names override `'*'`:

```ts
metadata: {
  runtimeDetails: {
    networking: { type: 'limited', allow_package_managers: true },
  },
},
permissions: {
  default: {
    '*': 'ask',
    read_file: 'approve',
    delete_file: 'deny',
  },
  integrations: [
    {
      name: 'github',
      credentialId: 'github-credential-id',
      permissions: { '*': 'ask', 'issue.create': 'approve' },
    },
  ],
},
```

`approve` runs automatically, `deny` removes the tool, and `ask` suspends the
agent until the user decides in the console. Governed test and workflow tools
belong to the root agent so durable continuation has one exact model transcript. Workflow tools need no permission;
each invocation suspends durably until its child workflow finishes, including
any HITL wait.

Agent references flow in the other direction through a `core.agent` step's `params.agentReferenceKey`, which must exactly equal the `MultiAgentEngine` ID. Never use `agentId`.

For workflow-consumed fields, set `core.agent.params.outputFormat` to a JSON Schema and list mandatory fields in `required`. Read the bundled [structured agent output guide](agent-output.md) for a complete `label`/`reason` schema, downstream selectors, failure behavior, and verification steps. No external documentation is needed for this contract.

Further reading: [Multi-Agent API](https://culvii.com/docs/sdk-reference/multi-agent/engine/), [Tools and Permissions](https://culvii.com/docs/sdk-reference/multi-agent/tools-permissions/), and [Credentials](https://culvii.com/docs/sdk-reference/guides/credentials/).
