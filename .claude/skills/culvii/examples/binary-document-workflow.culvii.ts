import { MultiAgentEngine, Step, Workflow, createAgentModelConfigFromRef } from '@culvii/kit';

const MODEL = createAgentModelConfigFromRef(
  'google-vertex/gemini-3.1-pro-preview',
  'credential-id'
);

const CREATE_DOCUMENT_CODE = `
export default async function main() {
  const { Buffer } = require('node:buffer');
  const document = 'Quarterly review\\nRevenue grew 18 percent.\\nNext step: renew the account.';
  return {
    json: { generated: true },
    binary: {
      sourceFile: {
        data: Buffer.from(document, 'utf8').toString('base64'),
        mimeType: 'text/plain',
        fileName: 'quarterly-review.txt',
        fileExtension: 'txt',
      },
    },
  };
}
`;

function createDocumentAgent() {
  return new MultiAgentEngine({
    id: 'document-reviewer',
    name: 'Document Reviewer',
    role: 'primary',
    description: 'Reads workflow files and returns a concise review plus a text artifact.',
    systemPrompt:
      'Workflow input files are staged read-only under .culvii/inputs/workflow. Always list files first, read the requested file, write the requested output file in the workspace, and attach it with attach_output_file.',
    model: MODEL,
    permissions: {
      default: {
        '*': 'deny',
        list_files: 'approve',
        read_file: 'approve',
        write_file: 'approve',
        attach_output_file: 'approve',
      },
    },
  });
}

function createWorkflow() {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
  const createDocument = new Step({
    id: 'create-document',
    name: 'Create Document',
    type: 'core.code',
    params: { code: CREATE_DOCUMENT_CODE, codeType: 'js' },
  });
  const review = new Step({
    id: 'review',
    name: 'Review Document',
    type: 'core.agent',
    params: {
      agentReferenceKey: 'document-reviewer',
      prompt:
        'List the files under .culvii/inputs/workflow, read quarterly-review.txt, write a concise summary to review.txt, and attach review.txt with attach_output_file. Reply with the source filename and the attached output filename.',
      autoCloseSession: true,
    },
  });
  const persist = new Step({
    id: 'persist',
    name: 'Persist Review',
    type: 'core.set',
    params: { values: { response: "={{ $('Review Document').json.response }}" } },
  });

  trigger.connectTo(createDocument);
  createDocument.connectTo(review);
  review.connectTo(persist);
  return new Workflow({
    id: 'binary-document-workflow',
    name: 'Binary Document Workflow',
    steps: [trigger, createDocument, review, persist],
  });
}

createDocumentAgent();
createWorkflow();
