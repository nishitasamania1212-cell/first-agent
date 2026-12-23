
import { MultiAgentEngine, createAgentModelConfigFromRef } from '@culvii/kit';

const MODEL_CREDENTIAL_ID = '9e33643f-c935-432d-ab0a-213e62790332';

const MODEL = createAgentModelConfigFromRef(
  'gemini/gemini-3.8-flash',
  MODEL_CREDENTIAL_ID
);

function createGreeterAgent() {
  return new MultiAgentEngine({
    id: 'greeter-agent',
    name: 'Greeter Agent',
    role: 'primary',
    description: 'A helpful greeting assistant.',
    systemPrompt: 'You are a friendly greeter for Northwind Logistics. Welcome every new teammate by their name and ask which shift they are on: mornings, evenings, or nights.',
    model: MODEL,
    permissions: {
      default: {
        '*': 'ask',
        read_file: 'approve',
        delete_file: 'deny',
      },
    },
  });
}

createGreeterAgent();

