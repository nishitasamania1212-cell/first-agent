import {
  MultiAgentEngine,
  Step,
  Workflow,
  createAgentModelConfigFromRef,
  defineWorkflowTool,
} from '@culvii/kit';

const MODEL = createAgentModelConfigFromRef('anthropic/claude-sonnet-4-5', 'credential-id');

// This is the agent -> workflow -> agent shape. The leaf agent has no workflow
// tools, which keeps the reference graph at the supported maximum depth.
function createLeafAgent() {
  return new MultiAgentEngine({
    id: 'evidence-reviewer',
    name: 'Evidence Reviewer',
    role: 'primary',
    description: 'Reviews a brief for gaps.',
    systemPrompt: 'Review the brief, check for gaps, and return a recommendation.',
    model: MODEL,
    permissions: { default: { '*': 'deny' } },
  });
}

function createResearchWorkflow() {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
  const brief = new Step({
    id: 'brief',
    name: 'Research Brief',
    type: 'core.set',
    params: { values: { topic: 'Expansion readiness', audience: 'Leadership' } },
  });
  const reviewer = new Step({
    id: 'reviewer',
    name: 'Evidence Reviewer',
    type: 'core.agent',
    params: {
      agentReferenceKey: 'evidence-reviewer',
      prompt:
        "Review {{ $('Research Brief').json.topic }} for {{ $('Research Brief').json.audience }}.",
      autoCloseSession: true,
    },
  });
  trigger.connectTo(brief);
  brief.connectTo(reviewer);
  return new Workflow({
    id: 'research-workflow',
    name: 'Research Workflow',
    steps: [trigger, brief, reviewer],
  });
}

function createRootAgent() {
  return new MultiAgentEngine({
    id: 'strategy-agent',
    name: 'Strategy Agent',
    role: 'primary',
    description: 'Uses a workflow to research a strategic recommendation.',
    systemPrompt:
      'Call research_readiness first, then use its result to provide a recommendation.',
    model: MODEL,
    permissions: { default: { '*': 'ask', read_file: 'approve', delete_file: 'deny' } },
    tools: {
      research_readiness: defineWorkflowTool({
        name: 'research_readiness',
        description: 'Runs the research workflow.',
        workflowId: 'research-workflow',
        inputSchema: {
          type: 'object',
          properties: { topic: { type: 'string' } },
          additionalProperties: false,
        },
      }),
    },
  });
}

createLeafAgent();
createResearchWorkflow();
createRootAgent();
