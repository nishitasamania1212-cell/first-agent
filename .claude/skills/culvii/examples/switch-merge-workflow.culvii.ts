import { Step, Workflow } from '@culvii/kit';

// Routes an account by tier with core.switch (outputs 0..rules.length-1, plus fallback at
// rules.length), runs two concurrent enrichment branches, and waits for both with core.merge
// (explicit AND-join) before building the final summary.
function createWorkflow() {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });

  const routeByTier = new Step({
    id: 'route-by-tier',
    name: 'Route By Tier',
    type: 'core.switch',
    params: {
      rules: [
        {
          name: 'enterprise',
          value1: '={{ $json.tier }}',
          operation: 'equal',
          value2: 'enterprise',
        },
        {
          name: 'pro',
          value1: '={{ $json.tier }}',
          operation: 'equal',
          value2: 'pro',
        },
      ],
    },
  });

  const enterpriseTier = new Step({
    id: 'enterprise-tier',
    name: 'Enterprise Tier',
    type: 'core.set',
    params: { values: { slaHours: 1, dedicatedSupport: true } },
  });
  const proTier = new Step({
    id: 'pro-tier',
    name: 'Pro Tier',
    type: 'core.set',
    params: { values: { slaHours: 8, dedicatedSupport: false } },
  });
  const starterTier = new Step({
    id: 'starter-tier',
    name: 'Starter Tier',
    type: 'core.set',
    params: { values: { slaHours: 24, dedicatedSupport: false } },
  });

  // Non-core.merge fan-in acts as an implicit OR-join for mutually exclusive switch branches.
  const selectedPlan = new Step({
    id: 'selected-plan',
    name: 'Selected Plan',
    type: 'core.set',
    params: {
      values: {
        matchedTier: "={{ $('Route By Tier').json.matchedRule }}",
        slaHours: '={{ $json.slaHours }}',
        dedicatedSupport: '={{ $json.dedicatedSupport }}',
      },
    },
  });

  const enrichBilling = new Step({
    id: 'enrich-billing',
    name: 'Enrich Billing',
    type: 'core.set',
    params: { values: { source: 'billing', status: 'current' } },
  });
  const enrichUsage = new Step({
    id: 'enrich-usage',
    name: 'Enrich Usage',
    type: 'core.set',
    params: { values: { source: 'usage', activeSeats: 25 } },
  });

  // core.merge is an explicit AND-join: waits for every incoming branch before proceeding.
  const mergeEnrichment = new Step({
    id: 'merge-enrichment',
    name: 'Merge Enrichment',
    type: 'core.merge',
  });

  const summary = new Step({
    id: 'summary',
    name: 'Summary',
    type: 'core.set',
    params: {
      values: {
        tier: "={{ $('Selected Plan').json.matchedTier }}",
        slaHours: "={{ $('Selected Plan').json.slaHours }}",
        billingStatus: "={{ $('Enrich Billing').json.status }}",
        activeSeats: "={{ $('Enrich Usage').json.activeSeats }}",
      },
    },
  });

  trigger.connectTo(routeByTier);
  // Output 0..rules.length-1 match each rule in order; output rules.length (2) is Fallback.
  routeByTier.connectTo(enterpriseTier, { fromOutputIndex: 0 });
  routeByTier.connectTo(proTier, { fromOutputIndex: 1 });
  routeByTier.connectTo(starterTier, { fromOutputIndex: 2 });

  enterpriseTier.connectTo(selectedPlan);
  proTier.connectTo(selectedPlan);
  starterTier.connectTo(selectedPlan);

  selectedPlan.connectTo(enrichBilling);
  selectedPlan.connectTo(enrichUsage);
  enrichBilling.connectTo(mergeEnrichment);
  enrichUsage.connectTo(mergeEnrichment);
  mergeEnrichment.connectTo(summary);

  return new Workflow({
    id: 'switch-merge-workflow',
    name: 'Switch And Merge Workflow',
    steps: [
      trigger,
      routeByTier,
      enterpriseTier,
      proTier,
      starterTier,
      selectedPlan,
      enrichBilling,
      enrichUsage,
      mergeEnrichment,
      summary,
    ],
  });
}

createWorkflow();
