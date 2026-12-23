---
name: culvii
description: Use this skill when writing and validating Culvii agents, workflows, nodes, or dynamic UI surfaces with @culvii/kit and culvii dev, including recursive runtime expressions, surface bindings, and cross-resource references. Start culvii dev to validate and live-sync drafts, share the live Development Console URL printed by culvii dev, guide the user through triggering draft executions and reviewing/approving custom candidate surfaces in the Console while culvii dev stays running, collect the user's outcomes/decisions via the agent's native in-run question tool, restore any temporary manualTrigger snapshots, wait for culvii dev to sync the restored graph, and stop the tracked culvii dev process.
---

# Culvii authoring

Build Culvii resources in TypeScript using public @culvii/kit APIs. This file routes you to the minimum detailed references needed for the task.

## Start here

1. Inspect the project's package.json, culvii.yaml, and existing *.culvii.ts files before generating code.
2. Read [authoring files](references/authoring-files.md), then read only the task-specific references below.
3. Never invent node types, component types, props, flags, or APIs. Open the generated reference first.
4. Never write raw credentials. Resolve Culvii credential IDs through [integration selection](references/integrations.md); never ask the user to copy or paste an ID.
5. Author the requested resources as creator-private drafts in the selected organization and environment, then follow the authenticated validation loop in [the CLI development guide](references/cli-guide.md). Start `culvii dev` to validate and live-sync drafts. Share the live Development Console URL printed by `culvii dev` (e.g., `https://console.../<tenant>/development/dev`) with the user. Guide the user through triggering draft executions and reviewing/approving custom candidate surfaces in the Console while `culvii dev` stays running. Collect the user's outcomes/decisions via the agent's native in-run question tool. Restore any temporary `manualTrigger` snapshots, wait for `culvii dev` to sync the restored graph, and stop the tracked `culvii dev` process. Never guess the tenant, never run culvii deploy or culvii delete, and never leave culvii dev running.

For every newly authored workflow, offer runtime widget configuration before starting `culvii dev`. If the user opts in, follow [surface configuration and visual approval](references/surface-feedback.md): choose custom, existing, or default per node, and attach every custom candidate before the first validation. Do not finish while a custom surface is unvalidated or awaiting visual approval.

## Missing required inputs

- Gather every known blocking input before authoring placeholders. Ask them together in one interactive prompt, or the fewest batches allowed by the agent.
- Use the agent's native in-run question tool, such as Codex request_user_input or Claude AskUserQuestion, so the task pauses and resumes in the same run. Never return a final answer merely to request missing values.
- Use selectable options only when every option is a complete usable value or a decision that needs no dependent value. Options must come from the user's request, existing project files, or real command output; never invent IDs.
- An answer such as "DM by user ID" is incomplete when the actual user ID is still missing. If a semantic decision and an ID are both required, collect both in the same in-run prompt or immediately ask for the ID before continuing.
- For credentials, follow [integration selection](references/integrations.md). For an unknown channel, user, tenant, or resource ID, use a free-text input when the agent supports one. If the question UI only offers radio options plus custom/Other, explicitly ask the user to select custom/Other and paste the literal ID; do not offer a semantic radio answer that can be mistaken for the ID.
- After the user responds, verify that every required opaque value contains the literal usable ID. Continue authoring and validation automatically only when all required values are present. If no interactive question tool exists, leave the task explicitly waiting for input rather than marking it complete.

## Task routing

- Agents, models, skills/networking, permissions, and tools: [agents](references/agents.md) and [Kit API](references/kit-api.md).
- Workflows, steps, loops, branching, errors, and references: [workflows](references/workflows.md), [runtime values](references/runtime-values.md), and [validation](references/validation.md).
- Surfaces: [surface configuration and visual approval](references/surface-feedback.md), [surface authoring](references/surface-authoring.md), then [layout](references/surface-layout.md), [display](references/surface-display.md), or [input/actions](references/surface-input-actions.md).
- CLI use: [development lifecycle](references/cli-guide.md), [workflow feedback cycle](references/feedback-cycle.md), and [exact CLI reference](references/cli-reference.md).
- Credentials and provider integrations: [integration selection](references/integrations.md).
- Node selection: [node index](references/nodes-index.md), then the exact page linked below.

## Node references

- [`apollo`](references/node-apollo.md)
- [`argocd`](references/node-argocd.md)
- [`buffer`](references/node-buffer.md)
- [`clickupDoc`](references/node-clickup-doc.md)
- [`clickupTicket`](references/node-clickup-ticket.md)
- [`confluence`](references/node-confluence.md)
- [`core.agent`](references/node-core-agent.md)
- [`core.browserAutomation`](references/node-core-browser-automation.md)
- [`core.code`](references/node-core-code.md)
- [`core.http`](references/node-core-http.md)
- [`core.if`](references/node-core-if.md)
- [`core.jwt`](references/node-core-jwt.md)
- [`core.loop`](references/node-core-loop.md)
- [`core.loopBreak`](references/node-core-loop-break.md)
- [`core.loopContinue`](references/node-core-loop-continue.md)
- [`core.loopOutput`](references/node-core-loop-output.md)
- [`core.merge`](references/node-core-merge.md)
- [`core.set`](references/node-core-set.md)
- [`core.switch`](references/node-core-switch.md)
- [`costExplorer`](references/node-cost-explorer.md)
- [`cronTrigger`](references/node-cron-trigger.md)
- [`elasticsearch`](references/node-elasticsearch.md)
- [`gcp`](references/node-gcp.md)
- [`github`](references/node-github.md)
- [`githubPollTrigger`](references/node-github-poll-trigger.md)
- [`githubWebhookTrigger`](references/node-github-webhook-trigger.md)
- [`gmail`](references/node-gmail.md)
- [`gmailTrigger`](references/node-gmail-trigger.md)
- [`googleCalendar`](references/node-google-calendar.md)
- [`googleDocs`](references/node-google-docs.md)
- [`googleSecOps`](references/node-google-sec-ops.md)
- [`googleSecOpsTrigger`](references/node-google-sec-ops-trigger.md)
- [`googleWorkspace`](references/node-google-workspace.md)
- [`grafanaDashboard`](references/node-grafana-dashboard.md)
- [`grafanaDataSource`](references/node-grafana-data-source.md)
- [`grafanaQuery`](references/node-grafana-query.md)
- [`hibp.listDomains`](references/node-hibp-list-domains.md)
- [`hibp.stealerLogs`](references/node-hibp-stealer-logs.md)
- [`hubspot`](references/node-hubspot.md)
- [`jira`](references/node-jira.md)
- [`kubernetes`](references/node-kubernetes.md)
- [`linkedin`](references/node-linkedin.md)
- [`manualTrigger`](references/node-manual-trigger.md)
- [`microsoftEntra`](references/node-microsoft-entra.md)
- [`microsoftOutlook`](references/node-microsoft-outlook.md)
- [`microsoftOutlookTrigger`](references/node-microsoft-outlook-trigger.md)
- [`microsoftSharepoint`](references/node-microsoft-sharepoint.md)
- [`onionsearch`](references/node-onionsearch.md)
- [`prometheus`](references/node-prometheus.md)
- [`s3`](references/node-s3.md)
- [`slack`](references/node-slack.md)
- [`slackEventsTrigger`](references/node-slack-events-trigger.md)
- [`slackInteractionsTrigger`](references/node-slack-interactions-trigger.md)
- [`slackTrigger`](references/node-slack-trigger.md)
- [`supabase`](references/node-supabase.md)
- [`twilio`](references/node-twilio.md)
- [`waitTimer`](references/node-wait-timer.md)
- [`webhookTrigger`](references/node-webhook-trigger.md)

## Examples

- [Agent and workflow](examples/agent-workflow.culvii.ts)
- [Binary document workflow](examples/binary-document-workflow.culvii.ts)
- [Custom output surface](examples/custom-output-surface.culvii.ts)
- [Custom wait surface](examples/custom-wait-surface.culvii.ts)
- [Human-in-the-loop workflow](examples/human-in-the-loop-workflow.culvii.ts)
- [Integration agent workflow](examples/integration-agent-workflow.culvii.ts)
- [Loop with break, continue, and output](examples/loop-control-workflow.culvii.ts)
- [Nested agent workflow](examples/nested-agent-workflow.culvii.ts)
- [Multi-agent workflow tools](examples/multi-agent-workflow-tools.culvii.ts)
- [Output surface](examples/output-surface.culvii.ts)
- [Parallel loop](examples/parallel-loop-workflow.culvii.ts)
- [Switch and merge](examples/switch-merge-workflow.culvii.ts)
- [Wait surface](examples/wait-surface.culvii.ts)
- [Complete workflow](examples/complete-workflow.culvii.ts)

## Safety

Do not bypass platform validation, add unsupported surface markup/CSS/JavaScript, or expose raw binary data. Never run culvii deploy or culvii delete. Test workflows through the feedback cycle; do not execute standalone agents. Always close the exact culvii dev process you started and wait for it to exit before finishing. Workflow expressions use {{ ... }} selectors; surface bindings use JSON Pointer objects. Keep them separate.
