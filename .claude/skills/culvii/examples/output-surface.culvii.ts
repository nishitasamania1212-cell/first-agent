import { Step, Surface, Workflow } from '@culvii/kit';

function createOutputSurface() {
  return new Surface({
    id: 'result-surface',
    name: 'Result Surface',
    slot: 'output',
    definition: {
      schema: 'kit.ui/v1',
      root: 'outer',
      components: [
        { id: 'outer', type: 'Stack', children: ['card'] },
        { id: 'card', type: 'Card', props: { title: 'Execution result' }, children: ['inner'] },
        { id: 'inner', type: 'Stack', children: ['status', 'execution'] },
        {
          id: 'status',
          type: 'StatusPill',
          props: { status: { path: '/$output/Prepare/main/0/0/status' } },
        },
        {
          id: 'execution',
          type: 'Text',
          props: { text: { path: '/$exec/id', default: 'pending' } },
        },
      ],
    },
  });
}

function createWorkflow() {
  const prepare = new Step({
    id: 'prepare',
    name: 'Prepare',
    type: 'core.set',
    params: { values: { status: 'ready' } },
    ui: { output: createOutputSurface() },
  });
  return new Workflow({
    id: 'output-surface-workflow',
    name: 'Output Surface Workflow',
    steps: [prepare],
  });
}

createWorkflow();
