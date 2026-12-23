# Workflows

Create steps with `new Step(config)`, connect them with `connectTo`, then pass every step to `new Workflow({ id, name, active?, steps })`. Step IDs and names must be unique within a workflow. Steps support `disabled`, `credentials`, `onError`, and `ui`; workflows and steps do not have a `description` field.

```ts
const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
const set = new Step({
  id: 'prepare', name: 'Prepare', type: 'core.set',
  params: { values: { request: 'Review this account' } },
  onError: 'stopWorkflow',
});
trigger.connectTo(set);
new Workflow({ id: 'review-workflow', name: 'Review Workflow', steps: [trigger, set] });
```

`connectTo(next, { fromPort?, fromOutputIndex?, toInputIndex? })` defaults to port `main` and indexes `0`. For an `core.if`, output index `0` is true and `1` is false. List all connected steps in the workflow even when the graph branches.

Credentialed integration nodes require `credentials: { name, id }` on the Step. `core.http` accepts an optional one; see [generic HTTP credentials](integrations.md#generic-http-credentials). `pauseAfterExecution: true` pauses after any node; assigning a wait surface also enables it.

`active` (default `true`) controls whether deploy switches triggers on. On a workflow's first deploy, every cron, polling and webhook trigger is switched on. On later deploys, only trigger steps new in that version are switched on; existing triggers keep their current on/off state. `active: false` never switches a trigger on, and it does not switch off a trigger that is already running: that is done in the console.

Workflow-tool target rules:

- Exactly one `manualTrigger`, unless `triggerNodeName` selects among multiple manual triggers.
- A workflow invoked as a tool by a workflow-invoked agent (`workflow → agent → workflow`) cannot contain a `core.agent` step, and a `core.agent` step inside a tool-invoked workflow (`agent → workflow → agent`) cannot itself define workflow tools.
- Trigger workflows such as cron, webhook, and polling triggers are not workflow-tool targets.
- Every `workflowId` and `agentReferenceKey` must resolve in the collected resource graph.
- Maximum resource reference depth is 3. Valid examples are workflow → agent → workflow and agent → workflow → agent.

## Loops

Call `workflow.loop({ id?, name, items, parallel, body })` to add a `core.loop` step. It returns the step for wiring post-loop steps via `loopStep.connectTo(next)`. `parallel: true` runs iterations concurrently; `false` runs sequentially.

The `body` receives a builder `b` to register steps with `b.step({ ... })` and must return the body's single `core.loopOutput` step. Reference the current item via `'={{ $item.json.field }}'` or `'={{ $item.field }}'`. After the loop, `$('<Loop Name>').json.results` holds the collected items.

`core.loopBreak` and `core.loopContinue` are valid only when `parallel: false`. Their `connectTo()` defaults to output index `1` (pass-through); index `0` stays unwired. Loops cap at 500 items, cannot contain triggers, and cannot be nested.

Simple loop (see [parallel-loop-workflow.culvii.ts](../examples/parallel-loop-workflow.culvii.ts)):

```ts
const loop = workflow.loop({
  id: 'process-items',
  name: 'Process Items',
  items: "={{ $('Fetch Items').json.items }}",
  parallel: true,
  body: b => {
    const process = b.step({
      id: 'process-item',
      name: 'Process Item',
      type: 'core.set',
      params: { values: { current: '={{ $item.json }}' } },
    });
    const record = b.step({
      id: 'record-item',
      name: 'Record Item',
      type: 'core.loopOutput',
      params: { values: { id: '={{ $item.id }}' } },
    });
    process.connectTo(record);
    return record;
  },
});
```

Complex sequential loop with `core.loopBreak`, `core.loopContinue`, and post-loop summary (see [loop-control-workflow.culvii.ts](../examples/loop-control-workflow.culvii.ts)):

```ts
const invoiceLoop = workflow.loop({
  id: 'invoice-loop',
  name: 'Invoice Loop',
  items: "={{ $('Invoices').json.invoices }}",
  parallel: false,
  body: b => {
    const stopAtCutoff = b.step({
      id: 'stop-at-cutoff',
      name: 'Stop At Cutoff',
      type: 'core.loopBreak',
      params: {
        conditions: [
          {
            value1: '={{ $item.json.issuedAt }}',
            operation: 'before',
            value2: "={{ $('Invoices').json.cutoff }}",
          },
        ],
        combineOperation: 'all',
      },
    });
    const skipPaid = b.step({
      id: 'skip-paid',
      name: 'Skip Paid',
      type: 'core.loopContinue',
      params: {
        conditions: [{ value1: '={{ $item.json.status }}', operation: 'equal', value2: 'paid' }],
        combineOperation: 'all',
      },
    });
    const recordReminder = b.step({
      id: 'record-reminder',
      name: 'Record Reminder',
      type: 'core.loopOutput',
      params: { values: { invoiceId: '={{ $item.json.id }}' } },
    });
    stopAtCutoff.connectTo(skipPaid);
    skipPaid.connectTo(recordReminder);
    return recordReminder;
  },
});
invoiceLoop.connectTo(summary);
```

## Branching and joining (`core.if`, `core.switch`, `core.merge`)

- `core.if`: evaluates `params.conditions` (`combineOperation: 'all' | 'any'`); output index `0` is true and `1` is false.
- `core.switch`: evaluates `params.rules` (`Array<{ name?, value1, operation, value2 }>`) top-to-bottom (first match wins and short-circuits). Output index `0 .. rules.length - 1` routes to each rule in order (`switchStep.connectTo(branch, { fromOutputIndex: i })`), and output index `rules.length` is the fallback output when no rule matches.
- `core.merge` vs. implicit OR-join: `core.merge` is an explicit **AND-join** that waits for every incoming predecessor branch to complete and passes all branch items through unchanged. Any other step type with multiple incoming edges is an implicit **OR-join** that proceeds on the first arriving predecessor and cancels still-running or paused losing branches (use an ordinary step to converge mutually exclusive `core.if`/`core.switch` branches, and `core.merge` to join concurrent fan-out branches).

Switch and merge example (see [switch-merge-workflow.culvii.ts](../examples/switch-merge-workflow.culvii.ts)):

```ts
const routeByTier = new Step({
  id: 'route-by-tier',
  name: 'Route By Tier',
  type: 'core.switch',
  params: {
    rules: [
      { name: 'enterprise', value1: '={{ $json.tier }}', operation: 'equal', value2: 'enterprise' },
      { name: 'pro', value1: '={{ $json.tier }}', operation: 'equal', value2: 'pro' },
    ],
  },
});
routeByTier.connectTo(enterpriseTier, { fromOutputIndex: 0 });
routeByTier.connectTo(proTier, { fromOutputIndex: 1 });
routeByTier.connectTo(starterTier, { fromOutputIndex: 2 }); // fallback at rules.length

const mergeEnrichment = new Step({
  id: 'merge-enrichment',
  name: 'Merge Enrichment',
  type: 'core.merge',
});
enrichBilling.connectTo(mergeEnrichment);
enrichUsage.connectTo(mergeEnrichment);
mergeEnrichment.connectTo(summary);
```

See [nodes-index.md](nodes-index.md) before choosing a node and open that node's page for exact props.

Further reading: [Workflow API](https://culvii.com/docs/sdk-reference/workflows/building-workflows/) and [Executing workflows](https://culvii.com/docs/sdk-reference/workflows/execution/).
