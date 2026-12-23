
import { Workflow, Step } from '@culvii/kit';

function createGreetingWorkflow() {
  const trigger = new Step({
    id: 'manual-trigger',
    name: 'Manual Trigger',
    type: 'manualTrigger',
    params: {
      payloadSchema: [
        {
          key: 'name',
          type: 'string',
          displayName: 'Name',
          required: true,
        },
      ],
    },
  });

  const agentStep = new Step({
    id: 'greeter-agent-node',
    name: 'Greeter Agent',
    type: 'core.agent',
    params: {
      agentReferenceKey: 'greeter-agent',
      prompt: '=Greet {{ $json.name }} by name and ask which shift they are on.',
      autoCloseSession: true,
    },
  });

  trigger.connectTo(agentStep);

  return new Workflow({
    id: 'greeting-workflow',
    name: 'Greeting Workflow',
    steps: [trigger, agentStep],
  });
}

createGreetingWorkflow();

