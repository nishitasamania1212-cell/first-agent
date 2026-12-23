# Validation and common failures

- `agentReferenceKey` must resolve to a collected agent ID; `agentId` is invalid.
- `core.agent.outputFormat` is a JSON Schema for the emitted JSON payload. List mandatory fields in `required` and use constraints such as `minLength` when empty values are invalid. Draft sync cannot verify model output: runtime checks the schema before starting the agent and validates the reply before completing its turn. Invalid output gets up to three correction attempts after the initial response with the validation error and no tools. If required fields are still missing or values remain invalid, the agent and parent workflow fail with `AGENT_OUTPUT_VALIDATION_FAILED`. See the bundled [structured output guide](agent-output.md).
- Workflow-tool `workflowId` values and local custom surface keys must resolve.
- Workflow-tool targets follow the trigger, agent-node, and reference-depth rules in [workflows.md](workflows.md).
- Loop items must resolve to an array of at most 500 items. A `workflow.loop()` body must register steps with `b.step(...)`, return its single `core.loopOutput` step, contain no triggers or nested loops, and use `core.loopBreak`/`core.loopContinue` only when `parallel: false`.
- Configure test networking and skills in `metadata.runtimeDetails`, and tool permissions in `permissions`.
- Credentialed nodes require `{ name, id }`; model configs require `credentialId`. Never author raw secrets. For `core.http`, that means no literal token, password or API key in `bearerToken`, `username`/`password`, `headers`, `queryParameters`, `url` or `body`. An expression that reads a token a previous step obtained at runtime is fine. Use a [generic HTTP credential](integrations.md#generic-http-credentials) instead; a step cannot combine one with inline `authentication`.
- A surface's slot must match `ui.output` or `ui.wait`.
- Surface component IDs must be unique, reachable, and connected by ID references. Maximum graph depth is 12 and maximum component count is 300.
- Use only active catalog types. Reserved types are rejected.
- Bindings accept `$output`, `$input`, `$exec`, `$binary`, and wait-only `$form`; JSON Pointer syntax and step names must be exact.
- Output surfaces allow navigation actions. Wait surfaces additionally allow node resume/stop actions and form input.
- A versioned custom surface reference may point to a published version. An unversioned local custom surface must be present in the same collected graph.

When validation fails, fix the resource definition rather than bypassing validation. Keep running `culvii dev` after each fix until evaluation, validation, and draft sync succeed. Do not present the resources as complete while errors remain.

After validation succeeds, use the [workflow feedback cycle](feedback-cycle.md) for requested workflows. Feedback runtime overrides never replace platform validation.

Further reading: [Error Handling](https://culvii.com/docs/sdk-reference/guides/error-handling/).
