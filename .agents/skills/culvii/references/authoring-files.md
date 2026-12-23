# Authoring files

Before writing code, inspect `package.json`, `culvii.yaml`, and every existing `*.culvii.ts` file (scaffolded under `src/*.culvii.ts` by `culvii init`). Preserve the project's module style and dependency versions.

Each evaluated `*.culvii.ts` file should import public APIs from `@culvii/kit`, construct resources inside named functions, and call those functions at the bottom. Do not export resources as a substitute for construction: `culvii dev` discovers resources when their constructors run.

```ts
import { MultiAgentEngine, Step, Surface, Workflow, createAgentModelConfigFromRef } from '@culvii/kit';

const MODEL = createAgentModelConfigFromRef('openai/gpt-4.1', 'CREDENTIAL_ID');

function createAgent() { return new MultiAgentEngine({ /* ... */ }); }
function createWorkflow() { return new Workflow({ /* ... */ }); }
function createSurface() { return new Surface({ /* ... */ }); }

createAgent();
createWorkflow();
createSurface();
```

Organizations (tenants) own resources. Workflows and ordinary agents are scoped to an organization and environment. Use stable kebab-case resource IDs and unique step names: the authored resource `id` supplies its reference key; generated `wfl_…` and `agt_…` IDs identify stored resources. Use reference keys for authored relationships.

For published workflows and ordinary agents, organization + environment + resource type + reference key identifies a version family across authors. Changed content, including workflow step conditions, creates a new version; identical content stays unchanged. A new key creates a separate asset, and assets omitted from a submission remain untouched.

Credential IDs are references to credentials stored in Culvii; never place raw secrets in source.
