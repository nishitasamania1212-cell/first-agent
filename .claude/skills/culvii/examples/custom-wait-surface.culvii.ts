import { Step, Surface, Workflow } from '@culvii/kit';

const approvalSurface = new Surface({
  id: 'expense-approval',
  name: 'Expense Approval',
  description: 'Shows an amount and collects a reviewer comment for the console decision bar.',
  slot: 'wait',
  definition: {
    schema: 'kit.ui/v1',
    root: 'form',
    components: [
      { id: 'form', type: 'Form', children: ['amount', 'comment'] },
      {
        id: 'amount',
        type: 'KeyValue',
        props: {
          entries: [
            { label: 'Requested amount', value: { path: '/$input/Collect Request/main/0/0/amount' } },
          ],
        },
      },
      {
        id: 'comment',
        type: 'TextArea',
        props: { label: 'Reviewer comment', bind: '/$form/comment' },
      },
    ],
    form: {
      fields: [{ name: 'comment', label: 'Reviewer comment', type: 'textarea' }],
    },
  },
});

function createApprovalWorkflow(id: string, selection: 'define' | 'reuse', amount: number) {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
  const collect = new Step({
    id: 'collect',
    name: 'Collect Request',
    type: 'core.set',
    params: { values: { amount, stage: 'awaiting-approval' } },
  });
  const approval = new Step({
    id: 'approval',
    name: 'Approval',
    type: 'core.set',
    params: { values: { reviewer: 'manager' } },
    ui: {
      wait:
        selection === 'define'
          ? approvalSurface
          : { kind: 'custom', surfaceKey: approvalSurface.id },
    },
  });
  const result = new Step({
    id: 'result',
    name: 'Persist Decision',
    type: 'core.set',
    params: { values: { approved: "={{ $('Approval').json.approved }}" } },
  });

  trigger.connectTo(collect);
  collect.connectTo(approval);
  approval.connectTo(result);
  return new Workflow({ id, name: id, steps: [trigger, collect, approval, result] });
}

// A wait surface automatically sets pauseAfterExecution: true. It can be
// reused by key in another workflow, and $form is valid only in the wait slot.
createApprovalWorkflow('manager-approval-workflow', 'define', 450);
createApprovalWorkflow('finance-approval-workflow', 'reuse', 12000);
