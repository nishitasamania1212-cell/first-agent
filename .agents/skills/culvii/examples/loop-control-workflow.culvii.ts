import { Step, Workflow } from '@culvii/kit';

// Sequential loop over newest-first invoices: skips paid ones (continue), stops at the first
// invoice older than the cutoff (break), and records a reminder for the rest (loopOutput).
// Expected results: INV-105 and INV-103. INV-104 is skipped, INV-102 breaks, INV-101 never runs.
function createWorkflow() {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
  const invoices = new Step({
    id: 'invoices',
    name: 'Invoices',
    type: 'core.set',
    params: {
      values: {
        cutoff: '2026-09-01',
        invoices: [
          { id: 'INV-105', status: 'open', amount: 420, issuedAt: '2026-09-20' },
          { id: 'INV-104', status: 'paid', amount: 150, issuedAt: '2026-09-18' },
          { id: 'INV-103', status: 'open', amount: 980, issuedAt: '2026-09-12' },
          { id: 'INV-102', status: 'open', amount: 75, issuedAt: '2026-08-30' },
          { id: 'INV-101', status: 'open', amount: 310, issuedAt: '2026-08-02' },
        ],
      },
    },
  });

  const workflow = new Workflow({
    id: 'invoice-reminder-loop',
    name: 'Invoice Reminder Loop',
    steps: [trigger, invoices],
  });


  const invoiceLoop = workflow.loop({
    id: 'invoice-loop',
    name: 'Invoice Loop',
    items: "={{ $('Invoices').json.invoices }}",
    // core.loopBreak and core.loopContinue are only allowed in a sequential loop.
    parallel: false,
    body: b => {
      const stopAtCutoff = b.step({
        id: 'stop-at-cutoff',
        name: 'Stop At Cutoff',
        type: 'core.loopBreak',
        params: {
          conditions: [
            {
              value1: '={{ $item.json.issuedAt }}',
              operation: 'before',
              value2: "={{ $('Invoices').json.cutoff }}",
            },
          ],
          combineOperation: 'all',
        },
      });
      const skipPaid = b.step({
        id: 'skip-paid',
        name: 'Skip Paid',
        type: 'core.loopContinue',
        params: {
          conditions: [{ value1: '={{ $item.json.status }}', operation: 'equal', value2: 'paid' }],
          combineOperation: 'all',
        },
      });
      const buildReminder = b.step({
        id: 'build-reminder',
        name: 'Build Reminder',
        type: 'core.set',
        params: {
          values: {
            invoiceId: '={{ $item.json.id }}',
            amount: '={{ $item.json.amount }}',
            message: 'Invoice {{ $item.json.id }} ({{ $item.json.amount }} USD) is still open.',
          },
        },
      });

      const recordReminder = b.step({
        id: 'record-reminder',
        name: 'Record Reminder',
        type: 'core.loopOutput',
        params: {
          values: {
            invoiceId: "={{ $('Build Reminder').json.invoiceId }}",
            amount: "={{ $('Build Reminder').json.amount }}",
            message: "={{ $('Build Reminder').json.message }}",
          },
        },
      });


      // loopBreak/loopContinue have two outputs, like core.if: index 0 carries the
      // break/continue marker and must stay unwired, index 1 is the pass-through for when the
      // condition is false. connectTo() defaults to index 1 for these node types, so no
      // explicit fromOutputIndex is needed here.
      stopAtCutoff.connectTo(skipPaid);
      skipPaid.connectTo(buildReminder);
      buildReminder.connectTo(recordReminder);
      return recordReminder;
    },
  });

  const summary = new Step({
    id: 'summary',
    name: 'Summary',
    type: 'core.set',
    params: {
      values: {
        remindersQueued: "={{ $('Invoice Loop').json.results.length }}",
        reminders: "={{ $('Invoice Loop').json.results }}",
      },
    },
  });
  workflow.addStep(summary);

  // core.loop has two outputs: index 0 ("body") fires once per iteration and is wired to the
  // body internally by workflow.loop(); index 1 ("main") fires once after the loop finishes,
  // with the aggregated results. connectTo() defaults to index 1 for core.loop, so no explicit
  // fromOutputIndex is needed to wire the post-loop step.
  trigger.connectTo(invoices);
  invoices.connectTo(invoiceLoop);
  invoiceLoop.connectTo(summary);
  return workflow;
}

createWorkflow();
