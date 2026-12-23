import { Step, Surface, Workflow } from '@culvii/kit';

function createWaitSurface() {
  return new Surface({
    id: 'approval-surface', name: 'Approval Surface', slot: 'wait',
    definition: { schema: 'kit.ui/v1', root: 'form', components: [
      { id: 'form', type: 'Form', props: { title: 'Review result' }, children: ['comment'] },
      { id: 'comment', type: 'TextArea', props: { label: 'Comment', bind: '/$form/comment' } },
    ], form: { fields: [{ name: 'comment', label: 'Comment', type: 'textarea' }] } },
  });
}

function createWorkflow() {
  const review = new Step({
    id: 'review', name: 'Review', type: 'core.set', params: { values: { status: 'pending' } },
    ui: { wait: createWaitSurface() },
  });
  return new Workflow({ id: 'approval-workflow', name: 'Approval Workflow', steps: [review] });
}

createWorkflow();
