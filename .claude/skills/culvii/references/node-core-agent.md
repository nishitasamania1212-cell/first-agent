# core.agent

- Type ID: `core.agent`
- Kind: `action`
- Credentials: not required
- Feedback mock: not required

## Props

- `agentReferenceKey`: string; required
- `prompt`: string; required
- `autoCloseSession`: boolean; optional
- `outputFormat`: json; optional
- `pauseAfterExecution`: boolean; optional


## Define the output fields

`core.agent.params.outputFormat` is a **JSON Schema**, not an example response or a list of field names. Pass a schema object with `type: 'object'`. Use JSON Schema draft-07 keywords such as `properties`, `required`, `enum`, `minLength`, and `additionalProperties`. For providers other than OpenAI, a property is optional unless listed in `required`; `required` checks presence, while `minLength: 1` also rejects an empty string.

The platform supplies the schema through the AI SDK structured-output option rather than adding it to the system prompt. The SDK parses the final JSON response and validates it with Ajv before completing the agent turn. Provider schema support varies; unsupported provider schema features can fail the request before a response is generated. If required fields are missing or values violate the schema, the platform sends the validation error back in the same conversation and allows up to three correction attempts after the initial response. Correction attempts have no tools, so they cannot repeat external actions. Validation stops the loop as soon as an answer passes; at most four responses are checked (the initial response plus three corrections). If all three corrections fail validation, the agent turn and its parent workflow fail; downstream steps do not run. The correction count is saved with the execution and reused if the execution resumes; this does not guarantee automatic recovery after a worker crash. Invalid schemas fail at runtime setup without a correction attempt. Values are not coerced, defaults are not inserted, and extra properties are not stripped. Use an inline schema with local references only; remote references, async schemas, unsupported formats, and unknown keywords are rejected without fetching anything from the internet.

The schema describes the emitted JSON payload directly. Do not add an outer `output`, `response`, or `json` wrapper unless it is actually part of your intended data contract. The full object is checked first, so a schema-defined `json` field is preserved. For older persisted responses, a legacy `{ json: {...}, binary: {...} }` envelope can be unwrapped only when the schema does not define a top-level `json` property and its inner payload matches. New structured responses follow the schema directly. With `outputFormat`, the platform does not add `status` or `response`; include them in your schema and require the model to return them if needed.

Without `outputFormat`, no custom fields are guaranteed. JSON object replies retain the legacy `status`/`response` normalization, and plain text becomes `{ status: 'completed', response: '<text>' }`. Do not assume this produces fields such as `label` and `reason`.

## OpenAI strict schemas

OpenAI structured output always uses `strictJsonSchema: true`, including when an agent has an older `strictJsonSchema: false` setting. The platform checks compatibility before creating the workflow agent session and checks again before generation when a run resumes. An incompatible schema fails with `AGENT_OUTPUT_VALIDATION_FAILED` and a schema path before contacting OpenAI; it does not consume correction attempts.

- The root must be an object, with no root `anyOf`.
- Every object, including objects inside arrays, unions, and local definitions, needs `additionalProperties: false`.
- Every declared property must appear in `required`. Represent an optional value as a **required nullable field**; do not omit its key.
- Use supported types, enums, nested `anyOf`, arrays with one item schema, and local JSON Pointer references (`$ref`/`$defs`). Remote references, tuple arrays, `allOf`, `oneOf`, `not`, conditional/dependent schemas, defaults, and unknown keywords are rejected.
- Stay within OpenAI's limits: 5,000 total properties, 10 nesting levels, 1,000 enum values, and 120,000 characters across property/definition names and enum/const strings. An enum with more than 250 values may contain at most 15,000 string characters. Fine-tuned models have additional restrictions on string, number, and array constraints. See [OpenAI supported schemas](https://developers.openai.com/api/docs/guides/structured-outputs#supported-schemas).

For example, an optional explanation becomes:

```ts
outputFormat: {
  type: 'object',
  properties: {
    label: { type: 'string', enum: ['billing', 'support'] },
    reason: { type: ['string', 'null'] },
  },
  required: ['label', 'reason'],
  additionalProperties: false,
}
```

Both `{ "label": "billing", "reason": "Invoice question" }` and `{ "label": "billing", "reason": null }` are valid; omitting `reason` is invalid. Existing OpenAI workflows with optional fields or open objects must update their schemas. The platform does not rewrite authored schemas or fall back to non-strict output. The default agent-node schema already meets these rules. Ajv still validates the returned value, and correction retries remain available for invalid generated output; provider request/authentication errors are not output corrections. Omitting `outputFormat` still uses the normal response path without structured-output validation.

## Example: classify, then read the result

Create an agent whose resource ID is `classifier-agent` using [agents](agents.md), then connect these steps in order:

```ts
const classify = new Step({
  id: 'classify',
  name: 'Classify',
  type: 'core.agent',
  params: {
    agentReferenceKey: 'classifier-agent',
    prompt: 'Classify this request as billing or support and explain why: {{ $json.request }}',
    autoCloseSession: true,
    outputFormat: {
      type: 'object',
      properties: {
        label: { type: 'string', enum: ['billing', 'support'] },
        reason: { type: 'string', minLength: 1 },
      },
      required: ['label', 'reason'],
      additionalProperties: false,
    },
  },
});
const result = new Step({
  id: 'result',
  name: 'Result',
  type: 'core.set',
  params: {
    values: {
      label: "={{ $('Classify').json.label }}",
      reason: "={{ $('Classify').json.reason }}",
    },
  },
});
trigger.connectTo(classify);
classify.connectTo(result);
```

For an agent response of `{ "label": "billing", "reason": "The request concerns an invoice." }`, `Result` receives those same two fields. Use the upstream step's **name** (`Classify`), not its ID (`classify`) or agent reference key. Immediately after `Classify`, `$json.label` and `$json.reason` also read its input payload. These expressions belong inside `={{ ... }}` for a whole parameter value, or `{{ ... }}` inside text; they are selectors, not JavaScript. See [runtime values](runtime-values.md) for branch and port rules.

A complete authoring example is bundled at [structured agent output workflow](../examples/structured-agent-output.culvii.ts). Resolve its model and credential using the local [agent](agents.md) and [integration](integrations.md) guides before running it; example credential values are placeholders.

## Verify behavior, not just status

Follow the [feedback cycle](feedback-cycle.md). Do not mock `core.agent`. Send representative trigger data such as `{ "request": "Please explain this invoice charge." }`, poll to a terminal status, and inspect both `Classify` and `Result` output items. Confirm `label` is an allowed value and `reason` is non-empty. On `AGENT_OUTPUT_VALIDATION_FAILED`, inspect the error's JSON path and missing property, fix the schema/prompt or authored graph, and rerun.

Schema validation cannot detect a typo in a later selector: a missing field in interpolated text becomes an empty string, while a missing whole-expression value can remain literal `={{ ... }}` text. Treat either as failed behavioral verification even if the execution status is `success`. Never add fallback strings merely to hide a missing required agent field.


Further reading: [Culvii core.agent node](https://culvii.com/docs/nodes/core/agent/).
