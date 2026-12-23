import { Step, Surface, Workflow } from '@culvii/kit';

const responseSurface = new Surface({
  id: 'http-response-summary',
  name: 'HTTP Response Summary',
  description: 'Displays an operation status and response body.',
  slot: 'output',
  definition: {
    schema: 'kit.ui/v1',
    root: 'card',
    components: [
      { id: 'card', type: 'Card', props: { title: 'Operation result' }, children: ['content'] },
      { id: 'content', type: 'Stack', children: ['status', 'body'] },
      {
        id: 'status',
        type: 'StatusPill',
        props: {
          label: { path: '/$output/Fetch Resource/main/0/0/statusMessage' },
          status: { path: '/$output/Fetch Resource/main/0/0/statusCode' },
        },
      },
      {
        id: 'body',
        type: 'JsonInspector',
        props: { value: { path: '/$output/Fetch Resource/main/0/0/body' } },
      },
    ],
  },
});

function createWorkflow(id: string, output: 'define' | 'reuse') {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
  const fetch = new Step({
    id: 'fetch',
    name: 'Fetch Resource',
    type: 'core.code',
    params: {
      code: `export default async function main() {
        return { json: { statusCode: 200, statusMessage: 'OK', body: { ready: true } } };
      }`,
      codeType: 'js',
    },
    // One workflow defines and attaches the custom output UI.
    ui:
      output === 'define'
        ? { output: responseSurface }
        : {
            // Another workflow can reuse it by key with a safe fallback.
            output: {
              kind: 'custom',
              surfaceKey: responseSurface.id,
              fallbackSurfaceId: 'default.json',
            },
          },
  });

  trigger.connectTo(fetch);
  return new Workflow({
    id,
    name:
      id === 'custom-output-surface-workflow'
        ? 'Custom Output Surface Workflow'
        : 'Reused Output Surface Workflow',
    steps: [trigger, fetch],
  });
}

createWorkflow('custom-output-surface-workflow', 'define');
createWorkflow('reused-output-surface-workflow', 'reuse');
