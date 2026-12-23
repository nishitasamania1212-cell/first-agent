# Kit API

Generated from the public `@culvii/kit` source exports. Import authoring APIs only from `@culvii/kit`.

## Key signatures

- `new MultiAgentEngine(primaryConfig: PrimaryAgentConfig)`
- `createAgentModelConfigFromRef(modelRef, credentialId, options?)`
- `defineWorkflowTool({ name, description, workflowId, triggerNodeName?, inputSchema? })`
- `new Workflow({ id, name, active?, steps? })`
- `workflow.loop({ id?, name, items, parallel, body })`
- `new Step({ id?, name, type, params?, credentials?, disabled?, onError?, ui? })`
- `step.connectTo(nextStep, { fromPort?, fromOutputIndex?, toInputIndex? })`
- `new Surface({ id, name, description?, slot, definition })`

## Agents

`AgentBaseConfig`, `AgentIntegrationConfig`, `AgentMetadata`, `AgentModel`, `AgentModelConfig`, `AgentModelConfigOptions`, `AgentModelRef`, `AgentPermissions`, `AgentRole`, `AgentRuntimeDetails`, `AgentSkillSelection`, `BuiltInModelProvider`, `GithubSkillResource`, `MultiAgentEngine`, `PrimaryAgentConfig`, `SANDBOX_TOOL_NAMES`, `SandboxToolName`, `SandboxToolPermission`, `Tool`, `WorkflowToolConfig`, `createAgentModelConfigFromRef`, `defineWorkflowTool`, `parseAgentModelRef`

## Surfaces

`BinaryDescriptor`, `DefaultSurfaceSelection`, `ExecutionUiBinaryNodeValues`, `ExecutionUiDataModel`, `ExecutionUiNodeValues`, `ExecutionUiSurfaceEntry`, `ExecutionUiSurfaceMap`, `NodeSurfaceSlot`, `RuntimeSurface`, `RuntimeSurfaceAction`, `RuntimeSurfaceComponent`, `SerializedNodeUiConfig`, `SerializedSurface`, `SerializedSurfaceSelection`, `Surface`, `SurfaceAction`, `SurfaceBinding`, `SurfaceComponent`, `SurfaceConfig`, `SurfaceFormField`, `SurfaceReference`, `UISurfaceDefinition`, `UIValue`, `isSurface`

## Workflows and steps

`ConnectStepOptions`, `CredentialedNodeType`, `LoopBodyBuilder`, `NodeExpression`, `NodeParams`, `NodeParamsBase`, `NodeType`, `NodeTypeInput`, `NodeTypeParamsMap`, `NodeUiConfig`, `RegisteredNodeType`, `Resolvable`, `SerializedWorkflow`, `SerializedWorkflowStep`, `Step`, `StepCredentials`, `StepSurfaceSelection`, `Workflow`, `WorkflowConfig`, `WorkflowLoopConfig`, `WorkflowRuntimeConnection`, `WorkflowRuntimeConnections`, `WorkflowRuntimeNode`, `WorkflowRuntimeShape`, `WorkflowStepConfig`, `WorkflowStepConnection`

Further reading: [Workflow API](https://culvii.com/docs/sdk-reference/workflows/building-workflows/), [Multi-Agent API](https://culvii.com/docs/sdk-reference/multi-agent/engine/), and [Authentication](https://culvii.com/docs/sdk-reference/guides/credentials/).
