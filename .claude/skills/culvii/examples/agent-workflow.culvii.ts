import { MultiAgentEngine, Step, Workflow, createAgentModelConfigFromRef } from '@culvii/kit';

const MODEL = createAgentModelConfigFromRef('openai/gpt-4.1', 'credential-id');

function createAgent() {
  return new MultiAgentEngine({
    id: 'review-agent',
    name: 'Review Agent',
    role: 'primary',
    description: 'Reviews a request.',
    systemPrompt: 'Return a concise review.',
    model: MODEL,
    permissions: {
      default: {
        '*': 'ask',
        read_file: 'approve',
        git: 'ask',
        delete_file: 'deny',
      },
    },
  });
}

function createWorkflow() {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
  const run = new Step({
    id: 'run-review',
    name: 'Run Review',
    type: 'core.agent',
    params: {
      agentReferenceKey: 'review-agent',
      prompt: 'Review the request.',
      autoCloseSession: true,
    },
  });
  trigger.connectTo(run);
  return new Workflow({ id: 'review-workflow', name: 'Review Workflow', steps: [trigger, run] });
}

createAgent();
createWorkflow();
