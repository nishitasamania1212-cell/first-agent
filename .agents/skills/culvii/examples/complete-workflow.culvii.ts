import {
  MultiAgentEngine,
  Step,
  Workflow,
  createAgentModelConfigFromRef,
  defineWorkflowTool,
} from '@culvii/kit';

const MODEL = createAgentModelConfigFromRef('anthropic/claude-sonnet-4-5', 'credential-id');

function createLookupWorkflow() {
  const trigger = new Step({ id: 'lookup-trigger', name: 'Lookup Trigger', type: 'manualTrigger' });
  const lookup = new Step({
    id: 'lookup',
    name: 'Lookup',
    type: 'core.set',
    params: { values: { plan: 'Enterprise' } },
  });
  trigger.connectTo(lookup);
  return new Workflow({ id: 'lookup-workflow', name: 'Lookup Workflow', steps: [trigger, lookup] });
}

function createAgent() {
  return new MultiAgentEngine({
    id: 'concierge-agent',
    name: 'Concierge Agent',
    role: 'primary',
    description: 'Looks up and reviews account context.',
    systemPrompt: 'Use lookup_account before answering.',
    model: MODEL,
    permissions: { default: { '*': 'deny' } },
    tools: {
      lookup_account: defineWorkflowTool({
        name: 'lookup_account',
        description: 'Looks up account data.',
        workflowId: 'lookup-workflow',
      }),
    },
  });
}

function createParentWorkflow() {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
  const prepare = new Step({
    id: 'prepare',
    name: 'Prepare',
    type: 'core.set',
    params: {
      values: {
        account: 'Acme',
        nested: { ids: ['={{ $system.execId }}', '={{ $json.account }}'] },
      },
    },
  });
  const agent = new Step({
    id: 'agent',
    name: 'Concierge',
    type: 'core.agent',
    params: {
      agentReferenceKey: 'concierge-agent',
      prompt: "Review {{ $('Prepare').json.account }}",
      autoCloseSession: true,
    },
  });
  trigger.connectTo(prepare);
  prepare.connectTo(agent);
  return new Workflow({
    id: 'parent-workflow',
    name: 'Parent Workflow',
    steps: [trigger, prepare, agent],
  });
}

createLookupWorkflow();
createAgent();
createParentWorkflow();
