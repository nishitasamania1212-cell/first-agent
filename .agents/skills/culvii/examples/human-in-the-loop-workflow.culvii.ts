import {
  MultiAgentEngine,
  Step,
  Workflow,
  createAgentModelConfigFromRef,
  defineWorkflowTool,
} from '@culvii/kit';

const MODEL = createAgentModelConfigFromRef('openai/gpt-4.1', 'credential-id');

function createApprovalToolWorkflow() {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
  const approval = new Step({
    id: 'approval',
    name: 'Approval',
    type: 'core.set',
    params: {
      values: { stage: 'awaiting-review', amount: 1500 },
      // A resume request continues from this node.
      pauseAfterExecution: true,
    },
  });
  trigger.connectTo(approval);
  return new Workflow({
    id: 'discount-approval-workflow',
    name: 'Discount Approval Workflow',
    steps: [trigger, approval],
  });
}

function createAccountLookupWorkflow() {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
  const account = new Step({
    id: 'account',
    name: 'Account',
    type: 'core.set',
    params: { values: { plan: 'Enterprise', seats: 250 } },
  });
  trigger.connectTo(account);
  return new Workflow({
    id: 'account-lookup-workflow',
    name: 'Account Lookup Workflow',
    steps: [trigger, account],
  });
}

function createConciergeAgent() {
  return new MultiAgentEngine({
    id: 'discount-concierge',
    name: 'Discount Concierge',
    role: 'primary',
    description: 'Looks up an account and requests approval before offering a discount.',
    systemPrompt:
      'Call lookup_account first. If a discount is requested, call request_approval and wait for its human decision before answering.',
    model: MODEL,
    permissions: { default: { '*': 'ask', read_file: 'approve', delete_file: 'deny' } },
    tools: {
      lookup_account: defineWorkflowTool({
        name: 'lookup_account',
        description: 'Looks up account context.',
        workflowId: 'account-lookup-workflow',
        inputSchema: { type: 'object', properties: { account: { type: 'string' } } },
      }),
      request_approval: defineWorkflowTool({
        name: 'request_approval',
        description: 'Pauses for a human approval decision.',
        workflowId: 'discount-approval-workflow',
        inputSchema: { type: 'object', properties: { request: { type: 'string' } } },
      }),
    },
  });
}

function createWorkflow() {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
  const request = new Step({
    id: 'request',
    name: 'Request',
    type: 'core.set',
    params: { values: { customer: 'Acme Corp', request: 'Approve a renewal discount.' } },
  });
  const concierge = new Step({
    id: 'concierge',
    name: 'Concierge Agent',
    type: 'core.agent',
    params: {
      agentReferenceKey: 'discount-concierge',
      prompt: "Handle the request for {{ $('Request').json.customer }}.",
      autoCloseSession: true,
    },
  });
  const managerReview = new Step({
    id: 'manager-review',
    name: 'Manager Review',
    type: 'core.set',
    params: { values: { status: 'pending' }, pauseAfterExecution: true },
  });
  const persist = new Step({
    id: 'persist',
    name: 'Persist Decision',
    type: 'core.set',
    params: { values: { response: "={{ $('Concierge Agent').json.response }}" } },
  });

  trigger.connectTo(request);
  request.connectTo(concierge);
  concierge.connectTo(managerReview);
  managerReview.connectTo(persist);
  return new Workflow({
    id: 'discount-request-workflow',
    name: 'Discount Request Workflow',
    steps: [trigger, request, concierge, managerReview, persist],
  });
}

createApprovalToolWorkflow();
createAccountLookupWorkflow();
createConciergeAgent();
createWorkflow();
