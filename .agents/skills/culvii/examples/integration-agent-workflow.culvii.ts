import { MultiAgentEngine, Step, Workflow, createAgentModelConfigFromRef } from '@culvii/kit';

// Resolve both credentials through the integration picker before running dev.
const MODEL = createAgentModelConfigFromRef(
  'google-vertex/gemini-3.1-pro-preview',
  'credential-id'
);
const GMAIL = { name: 'gmail', id: 'credential-id' };

const CUTOFF_CODE = `
export default async function main() {
  return { cutoff: new Date(Date.now() - 5 * 60 * 1000).toISOString() };
}
`;

function createResearchAgent() {
  return new MultiAgentEngine({
    id: 'email-researcher',
    name: 'Email Researcher',
    role: 'primary',
    description: 'Researches a recent email and prepares a reply.',
    systemPrompt:
      'Read the supplied email subject and content, research its question with your approved web tools, and return only a concise reply body.',
    model: MODEL,
    metadata: {
      runtimeDetails: {
        networking: { type: 'unrestricted' },
      },
    },
    permissions: { default: { '*': 'deny', web_fetch: 'approve' } },
  });
}

function createWorkflow() {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
  const cutoff = new Step({
    id: 'cutoff',
    name: 'Compute Cutoff',
    type: 'core.code',
    params: { code: CUTOFF_CODE, codeType: 'js' },
  });
  const readEmail = new Step({
    id: 'read-email',
    name: 'Read Recent Email',
    type: 'gmail',
    credentials: GMAIL,
    params: {
      resource: 'message',
      operation: 'readAll',
      output: 'simple',
      limit: 10,
      userFilters: {
        filterBy: 'filters',
        filters: {
          readStatus: 'both',
          sender: 'sender@example.com',
          receivedAfter: "={{ $('Compute Cutoff').json.cutoff }}",
        },
      },
    },
  });
  const research = new Step({
    id: 'research',
    name: 'Research Email',
    type: 'core.agent',
    params: {
      agentReferenceKey: 'email-researcher',
      prompt:
        "Subject: {{ $('Read Recent Email').json.subject }}\nContent: {{ $('Read Recent Email').json.snippet }}\nPrepare the reply.",
      autoCloseSession: true,
    },
  });
  const sendReply = new Step({
    id: 'send-reply',
    name: 'Send Reply',
    type: 'gmail',
    credentials: GMAIL,
    params: {
      resource: 'message',
      operation: 'send',
      toRecipients: 'sender@example.com',
      subject: "Re: {{ $('Read Recent Email').json.subject }}",
      bodyContent: "={{ $('Research Email').json.response }}",
      additionalFields: { bodyContentType: 'text' },
    },
  });

  trigger.connectTo(cutoff);
  cutoff.connectTo(readEmail);
  readEmail.connectTo(research);
  research.connectTo(sendReply);
  return new Workflow({
    id: 'integration-agent-workflow',
    name: 'Integration Agent Workflow',
    steps: [trigger, cutoff, readEmail, research, sendReply],
  });
}

createResearchAgent();
createWorkflow();
