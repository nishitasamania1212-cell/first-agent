import { MultiAgentEngine, Step, Workflow, createAgentModelConfigFromRef } from '@culvii/kit';

// Resolve an enabled model and its credential with `culvii model list --env dev --json`.
const MODEL = createAgentModelConfigFromRef('openai/gpt-4.1', 'credential-id');

function createClassifierAgent() {
  return new MultiAgentEngine({
    id: 'classifier-agent',
    name: 'Classifier Agent',
    role: 'primary',
    description: 'Classifies requests as billing or support.',
    systemPrompt: 'Classify the request and return the JSON fields requested by the workflow.',
    model: MODEL,
  });
}

function createClassificationWorkflow() {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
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
  return new Workflow({
    id: 'classification-workflow',
    name: 'Classification Workflow',
    steps: [trigger, classify, result],
  });
}

createClassifierAgent();
createClassificationWorkflow();
