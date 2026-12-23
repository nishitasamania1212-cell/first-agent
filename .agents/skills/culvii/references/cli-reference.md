# CLI reference

Generated from the registered Commander command tree. Disabled and unregistered commands are excluded.

## `culvii`

Culvii CLI

Options:

- `--debug` — Enable debug logging to per-session JSONL logs in ~/.culvii/logs/ (or $CULVII_CONFIG_DIR/logs/)
- `--no-color` — Disable ANSI colors (same as NO_COLOR=1)
- `-V, --version` — output the version number

## `culvii auth`

Authentication commands

## `culvii auth login`

Login to Culvii

## `culvii auth logout`

Logout of Culvii

## `culvii delete <target>`

Preview impact and soft-delete a deployed asset

Options:

- `--dry-run` — Preview impact and in-flight runs without deleting
- `--env <env>` — Target environment (test or live; omit for tenant-wide surface)
- `--json` — Output machine-readable JSON
- `--resource-type <type>` — Resource type (agent, workflow, or surface)
- `-y, --yes` — Skip interactive confirmation prompt

## `culvii deploy`

Deploy agents, workflows and surfaces to test or live

Options:

- `--agent <slug...>` — Deploy only the specified agent(s) (<slug> or <pattern*>) and their dependencies
- `--env <env>` (required) — Environment (test or live)
- `--only <target...>` — Alias for --target: deploy only the specified asset(s) and their dependencies
- `--surface <slug...>` — Deploy only the specified surface(s) (<slug> or <pattern*>) and their dependencies
- `--workflow <slug...>` — Deploy only the specified workflow(s) (<slug> or <pattern*>) and their dependencies
- `-f, --file <path...>` — Deploy only assets defined in the specified file(s), folder(s), or glob(s) and their dependencies
- `-t, --target <target...>` — Deploy only the specified asset(s) (<slug>, <pattern*>, <type>:<slug>, or workflows|agents|surfaces) and their dependencies
- `-y, --yes` — Deploy without the confirmation prompt (required in CI / non-interactive shells)

## `culvii dev`

Start the development server and file watcher

## `culvii env [environment]`

Show or switch the active environment (dev, test, live)

## `culvii init [project-name]`

Scaffold a new Culvii project with working agent and workflow files

Options:

- `--here` — Scaffold into the current directory instead of a named subdirectory
- `--provider <provider>` — Model provider: openai | anthropic | gemini | vertexai | google-vertex
- `--skill [agent]` — Install the Culvii authoring skill bundle (claude|cursor|windsurf|github|opencode|gemini|kiro|codex|agents)
- `--template <template>` — Template: agent-only | agent-workflow | agent-workflow-tool
- `-y, --yes` — Accept all defaults non-interactively

## `culvii integration`

List and manage Culvii integrations

Options:

- `--env <env>` — Target environment (dev, test, or live)

## `culvii integration list`

List available integration credentials and their scopes

Options:

- `--json` — Print machine-readable JSON

## `culvii login`

Login to Culvii

## `culvii logout`

Logout of Culvii

## `culvii model`

Model catalog commands

Options:

- `--env <env>` — Target environment (dev, test, or live)

## `culvii model list`

List enabled models and whether this environment has a credential that can use them

Options:

- `--all` — Include models with no usable credential in this environment
- `--json` — Print machine-readable JSON

## `culvii rename <old-slug> <new-slug>`

Rename a resource

Options:

- `--env <env>` — Target environment (dev, test, or live)
- `--resource-type <type>` (required) — Type of resource (agent)

## `culvii skill`

Manage AI agent skills

## `culvii skill install`

Install the Culvii authoring skill bundle for AI agents

Options:

- `--agent <agent>` — Specify agent (claude|cursor|windsurf|github|opencode|gemini|kiro|codex|agents)
- `--force` — Replace an existing unmanaged Culvii skill directory
- `--global` — Install globally instead of in the current project

## `culvii switch [tenant-slug]`

Switch the active tenant context

## `culvii whoami`

Show current authenticated user context

Options:

- `--json` — Output as JSON

Further reading: [`culvii dev`](https://culvii.com/docs/cli/dev/) and [`culvii deploy`](https://culvii.com/docs/cli/deploy/).
