# Workflow feedback cycle

Use this only after `culvii dev` has validated and synced the requested draft resources.

1. Keep the tracked `culvii dev` process running.
2. Execute feedback only through a `manualTrigger`. If the selected authored trigger is cron, webhook, or polling, first snapshot its exact type, params, credentials, and other trigger-specific fields. Temporarily change that same step to `manualTrigger` while preserving its `id`, `name`, connections, and attached surfaces; remove incompatible trigger-only fields until restoration. Let the active `culvii dev` watcher validate and sync the temporary graph before continuing.
3. Share the live Development Console URL printed by `culvii dev` (e.g., `https://console.../<tenant>/development/dev`) with the user.
4. Guide the user to trigger the draft execution in the Console. The user will provide the representative payload matching the real runtime trigger's expected output shape directly in the Console UI. Never mock or invoke the cron, webhook, or polling implementation itself.
5. Wait for the user to complete the execution in the Console. Collect the user's outcomes/decisions via the agent's native in-run question tool.
6. On failure, inspect the failing step's input/output ports based on the user's feedback. Fix the authored resource, allow `culvii dev` to resync, and ask the user to rerun. Stop after three failed attempts and report the remaining error unless the user asks to continue.
7. On success, inspect the final and intermediate step outputs for the requested behavior. For `core.agent`, define required output fields with [a JSON Schema](agent-output.md) and verify those fields at both the agent step and every downstream consumer. Empty required values or literal unresolved expressions fail behavioral verification even when the execution status is `success`; fix the graph and rerun. If the workflow has custom candidate surfaces, guide the user to complete [surface review](surface-feedback.md#validate-execute-and-review) in the Console. Return to the development lifecycle only after all surface decisions are resolved; keep `culvii dev` running until then.
8. In success, failure, cancellation, and blocker cleanup, restore the temporarily converted trigger exactly from the snapshot. Wait for `culvii dev` to validate and sync the restored authored graph before stopping the dev process. Do not modify an originally authored manual trigger.

The platform applies these execution-only overrides; the agent must not write them into the authored files:

- Every node receives `pauseAfterExecution: false`.
- `core.agent` receives `autoCloseSession: true`.
- Agents outside the workflow are not executed.
- Surfaces do not control execution progress. Their visual approval uses sanitized execution output but does not change workflow execution.
