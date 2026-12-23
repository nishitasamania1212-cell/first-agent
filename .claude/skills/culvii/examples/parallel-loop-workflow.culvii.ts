import { Step, Workflow } from '@culvii/kit';

function createWorkflow() {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
  const accounts = new Step({
    id: 'accounts',
    name: 'Accounts',
    type: 'core.set',
    params: {
      values: {
        accounts: [
          { userId: 1, plan: 'enterprise' },
          { userId: 2, plan: 'pro' },
          { userId: 3, plan: 'pro' },
          { userId: 4, plan: 'starter' },
        ],
      },
    },
  });

  const workflow = new Workflow({
    id: 'account-enrichment-parallel-loop',
    name: 'Account Enrichment Parallel Loop',
    steps: [trigger, accounts],
  });

  const accountLoop = workflow.loop({
    id: 'account-loop',
    name: 'Account Loop',
    items: "={{ $('Accounts').json.accounts }}",
    // A parallel body cannot contain core.loopBreak or core.loopContinue.
    parallel: true,
    body: b => {
      const fetchProfile = b.step({
        id: 'fetch-profile',
        name: 'Fetch Profile',
        type: 'core.http',
        params: {
          method: 'GET',
          url: 'https://jsonplaceholder.typicode.com/users/{{ $item.json.userId }}',
          responseFormat: 'json',
        },
      });
      const recordProfile = b.step({
        id: 'record-profile',
        name: 'Record Profile',
        type: 'core.loopOutput',
        params: {
          values: {
            userId: '={{ $item.json.userId }}',
            plan: '={{ $item.json.plan }}',
            name: "={{ $('Fetch Profile').json.body.name }}",
            email: "={{ $('Fetch Profile').json.body.email }}",
            company: "={{ $('Fetch Profile').json.body.company.name }}",
          },
        },
      });

      fetchProfile.connectTo(recordProfile);
      return recordProfile;
    },
  });

  // Runs once after every iteration reports in. In parallel mode results follow the original
  // item order, not completion order.
  const summary = new Step({
    id: 'summary',
    name: 'Summary',
    type: 'core.set',
    params: {
      values: {
        profilesFetched: "={{ $('Account Loop').json.results.length }}",
        profiles: "={{ $('Account Loop').json.results }}",
      },
    },
  });
  workflow.addStep(summary);

  // core.loop has two outputs: index 0 ("body") fires once per iteration and is wired to the
  // body internally by workflow.loop(); index 1 ("main") fires once after the loop finishes,
  // with the aggregated results. connectTo() defaults to index 1 for core.loop, so no explicit
  // fromOutputIndex is needed to wire the post-loop step.
  trigger.connectTo(accounts);
  accounts.connectTo(accountLoop);
  accountLoop.connectTo(summary);
  return workflow;
}

createWorkflow();
