import {
  MultiAgentEngine,
  Step,
  Workflow,
  createAgentModelConfigFromRef,
  defineWorkflowTool,
} from '@culvii/kit';

const MODEL = createAgentModelConfigFromRef('openai/gpt-4.1', 'credential-id');

// Workflow tools target workflows, not agents. Keep these leaf workflows free
// of core.agent steps so the resource graph stays within the depth limit.
function createLeafWorkflow(id: string, name: string, values: Record<string, unknown>) {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
  const result = new Step({
    id: 'result',
    name,
    type: 'core.set',
    params: { values },
  });
  trigger.connectTo(result);
  return new Workflow({ id, name, steps: [trigger, result] });
}

const inventoryTool = defineWorkflowTool({
  name: 'check_inventory',
  description: 'Checks stock for a SKU.',
  workflowId: 'inventory-workflow',
  inputSchema: {
    type: 'object',
    properties: { sku: { type: 'string' } },
    additionalProperties: false,
  },
});

const shippingTool = defineWorkflowTool({
  name: 'quote_shipping',
  description: 'Returns shipping options for a destination.',
  workflowId: 'shipping-workflow',
  inputSchema: {
    type: 'object',
    properties: { destination: { type: 'string' } },
    additionalProperties: false,
  },
});

const complianceTool = defineWorkflowTool({
  name: 'screen_compliance',
  description: 'Screens an order destination for export restrictions.',
  workflowId: 'compliance-workflow',
  inputSchema: {
    type: 'object',
    properties: { destination: { type: 'string' } },
    additionalProperties: false,
  },
});

function createCoordinatorAgent() {
  return new MultiAgentEngine({
    id: 'fulfillment-coordinator',
    name: 'Fulfillment Coordinator',
    role: 'primary',
    description: 'Coordinates inventory, shipping, and compliance.',
    systemPrompt:
      'For every line item, check inventory and quote shipping. Check compliance and combine all returned facts into the final fulfillment plan.',
    model: MODEL,
    permissions: {
      default: {
        '*': 'ask',
        git: 'ask',
        delete_file: 'deny',
      },
    },
    tools: {
      check_inventory: inventoryTool,
      quote_shipping: shippingTool,
      screen_compliance: complianceTool,
    },
  });
}

function createWorkflow() {
  const trigger = new Step({ id: 'trigger', name: 'Manual Trigger', type: 'manualTrigger' });
  const order = new Step({
    id: 'order',
    name: 'Order',
    type: 'core.set',
    params: {
      values: {
        customer: 'Acme Corp',
        destination: 'DE',
        lineItems: [
          { sku: 'WIDGET-001', quantity: 12 },
          { sku: 'GADGET-114', quantity: 4 },
        ],
      },
    },
  });
  const coordinator = new Step({
    id: 'coordinator',
    name: 'Coordinator Agent',
    type: 'core.agent',
    params: {
      agentReferenceKey: 'fulfillment-coordinator',
      prompt:
        "Fulfill the order for {{ $('Order').json.customer }} shipping to {{ $('Order').json.destination }}. Process every line item and use your configured tools.",
      autoCloseSession: true,
    },
  });
  const persist = new Step({
    id: 'persist',
    name: 'Persist Plan',
    type: 'core.set',
    params: { values: { plan: "={{ $('Coordinator Agent').json.response }}" } },
  });

  trigger.connectTo(order);
  order.connectTo(coordinator);
  coordinator.connectTo(persist);
  return new Workflow({
    id: 'fulfillment-workflow',
    name: 'Fulfillment Workflow',
    steps: [trigger, order, coordinator, persist],
  });
}

createLeafWorkflow('inventory-workflow', 'Inventory Result', {
  available: 420,
  warehouse: 'us-east-1',
});
createLeafWorkflow('shipping-workflow', 'Shipping Quote', {
  carrier: 'GlobalEx',
  service: 'ground',
  etaDays: 4,
});
createLeafWorkflow('compliance-workflow', 'Compliance Result', {
  restricted: false,
  licenseRequired: false,
});
createCoordinatorAgent();
createWorkflow();
