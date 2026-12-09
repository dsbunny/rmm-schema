// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab
//
// `@type` field is optional for requests with no other required fields.
//
// Query and path parameters together with schema fields all follow snake_case
// convention for consistency with the API design.
//
// Schema and type names follow PascalCase convention for consistency with the
// API design.
import * as z from "zod";
import { dsbunnyRegistry } from '@dsbunny/zod-registry';
import { ErrorResponseSchema } from "@dsbunny/error-schema";
import { JsonPatchOperationSchema } from '@dsbunny/patch-schema';
import { DeviceSchema, DeviceBaseSchema, DeviceRegistrationSchema, DeviceStateSchema, DeviceStateBaseSchema, DeviceStatusSchema, DeviceStatusBaseSchema, } from './device.schema.js';
import { AgentSchema, AgentBaseSchema, AgentRegistrationSchema, AgentStateSchema, AgentStateBaseSchema, AgentStatusSchema, AgentStatusBaseSchema, } from './agent.schema.js';
// #region Devices
export const ListDevicesResponseSchema = z.object({
    '@type': z.literal('ListDevicesResponse')
        .describe('Type of the list devices response object'),
    devices: z.array(DeviceSchema),
    agents: z.array(AgentSchema).optional(),
    next_token: z.string().nullable(),
}).register(dsbunnyRegistry, {
    id: 'ListDevicesResponseSchema',
    description: 'The response schema for listing devices',
});
export const GetDeviceSuggestionsResponseSchema = z.object({
    '@type': z.literal('GetDeviceSuggestionsResponse').optional()
        .describe('Type of the get device suggestions response object'),
    c: z.string()
        .describe('Device name auto-complete for given prefix'),
    s: z.array(z.string())
        .describe('Device name suggestions for given input'),
}).register(dsbunnyRegistry, {
    id: 'GetDeviceSuggestionsResponseSchema',
    description: 'The response schema for getting device suggestions',
});
export const GetDeviceAvailabilityResponseSchema = z.object({
    '@type': z.literal('GetDeviceAvailabilityResponse')
        .describe('Type of the get device availability response object'),
    is_available: z.boolean()
        .describe('Indicates if the device name is available'),
}).register(dsbunnyRegistry, {
    id: 'GetDeviceAvailabilityResponseSchema',
    description: 'Get device availability response schema',
});
export const GetDeviceResponseSchema = z.object({
    '@type': z.literal('GetDeviceResponse')
        .describe('Type of the get device response object'),
    device: DeviceSchema,
    agents: z.array(AgentSchema).optional(),
    next_token: z.string().nullable(),
}).register(dsbunnyRegistry, {
    id: 'GetDeviceResponseSchema',
    description: 'Device retrieval response schema',
});
export const PatchDeviceBodySchema = z.object({
    '@type': z.literal('PatchDeviceBody')
        .describe('Type of the patch device request object'),
    patch_operations: z.array(JsonPatchOperationSchema).max(50)
        .describe('The list of JSON patch operations to apply to the device'),
}).register(dsbunnyRegistry, {
    id: 'PatchDeviceBodySchema',
    description: 'Device patch body schema',
});
export const PatchDeviceResponseSchema = z.object({
    '@type': z.literal('PatchDeviceResponse')
        .describe('Type of the patch device response object'),
    device: DeviceSchema,
}).register(dsbunnyRegistry, {
    id: 'PatchDeviceResponseSchema',
    description: 'Device patch response schema',
});
export const GetDeviceStateResponseSchema = z.object({
    '@type': z.literal('GetDeviceStateResponse')
        .describe('Type of the get device state response object'),
    device_state: DeviceStateSchema,
}).register(dsbunnyRegistry, {
    id: 'GetDeviceStateResponseSchema',
    description: 'Device state retrieval response schema',
});
export const UpdateDeviceStateBodySchema = z.object({
    '@type': z.literal('UpdateDeviceStateBody')
        .describe('Type of the update device state request object'),
    device_state: DeviceStateBaseSchema,
}).register(dsbunnyRegistry, {
    id: 'UpdateDeviceStateBodySchema',
    description: 'Device state body schema',
});
export const UpdateDeviceStateResponseSchema = z.object({
    '@type': z.literal('UpdateDeviceStateResponse')
        .describe('Type of the update device state response object'),
    device_state: DeviceStateSchema,
}).register(dsbunnyRegistry, {
    id: 'UpdateDeviceStateResponseSchema',
    description: 'Device state response schema',
});
export const PatchDeviceStateBodySchema = z.object({
    '@type': z.literal('PatchDeviceStateBody')
        .describe('Type of the patch device state request object'),
    patch_operations: z.array(JsonPatchOperationSchema).max(50),
}).register(dsbunnyRegistry, {
    id: 'PatchDeviceStateBodySchema',
    description: 'Device state patch body schema',
});
export const PatchDeviceStateResponseSchema = z.object({
    '@type': z.literal('PatchDeviceStateResponse')
        .describe('Type of the patch device state response object'),
    device_state: DeviceStateSchema,
}).register(dsbunnyRegistry, {
    id: 'PatchDeviceStateResponseSchema',
    description: 'Device state patch response schema',
});
export const GetDeviceStatusResponseSchema = z.object({
    '@type': z.literal('GetDeviceStatusResponse')
        .describe('Type of the get device status response object'),
    device_status: DeviceStatusSchema,
}).register(dsbunnyRegistry, {
    id: 'GetDeviceStatusResponseSchema',
    description: 'Device status retrieval response schema',
});
export const UpdateDeviceStatusBodySchema = z.object({
    '@type': z.literal('UpdateDeviceStatusBody')
        .describe('Type of the update device status request object'),
    device_status: DeviceStatusBaseSchema,
}).register(dsbunnyRegistry, {
    id: 'UpdateDeviceStatusBodySchema',
    description: 'Device status body schema',
});
export const UpdateDeviceStatusResponseSchema = z.object({
    '@type': z.literal('UpdateDeviceStatusResponse')
        .describe('Type of the update device status response object'),
    device_status: DeviceStatusSchema,
}).register(dsbunnyRegistry, {
    id: 'UpdateDeviceStatusResponseSchema',
    description: 'Device status response schema',
});
export const PatchDeviceStatusBodySchema = z.object({
    '@type': z.literal('PatchDeviceStatusBody')
        .describe('Type of the patch device status request object'),
    patch_operations: z.array(JsonPatchOperationSchema).max(50),
}).register(dsbunnyRegistry, {
    id: 'PatchDeviceStatusBodySchema',
    description: 'Device status patch body schema',
});
export const PatchDeviceStatusResponseSchema = z.object({
    '@type': z.literal('PatchDeviceStatusResponse')
        .describe('Type of the patch device status response object'),
    device_status: DeviceStatusSchema,
}).register(dsbunnyRegistry, {
    id: 'PatchDeviceStatusResponseSchema',
    description: 'Device status patch response schema',
});
export const CreateDeviceBodySchema = z.object({
    '@type': z.literal('CreateDeviceBody')
        .describe('Type of the create device request object'),
    device_data: DeviceBaseSchema,
}).register(dsbunnyRegistry, {
    id: 'CreateDeviceBodySchema',
    description: 'Create device body schema',
});
export const CreateDeviceResponseSchema = z.object({
    '@type': z.literal('CreateDeviceResponse')
        .describe('Type of the create device response object'),
    device_registration: DeviceRegistrationSchema,
}).register(dsbunnyRegistry, {
    id: 'CreateDeviceResponseSchema',
    description: 'Create device response schema',
});
export const CreateDeviceAgentBodySchema = z.object({
    '@type': z.literal('CreateDeviceAgentBody')
        .describe('Type of the create device agent request object'),
    client_request_token: z.string().max(64).optional()
        .describe('Client request token for short-term idempotency.'),
    agent_data: AgentBaseSchema,
}).register(dsbunnyRegistry, {
    id: 'CreateDeviceAgentBodySchema',
    description: 'Create device agent body schema',
});
export const CreateDeviceAgentResponseSchema = z.object({
    '@type': z.literal('CreateDeviceAgentResponse')
        .describe('Type of the create device agent response object'),
    agent_registration: AgentRegistrationSchema,
}).register(dsbunnyRegistry, {
    id: 'CreateDeviceAgentResponseSchema',
    description: 'Create device agent response schema',
});
// #endregion
// #region Agents
export const ListAgentsResponseSchema = z.object({
    '@type': z.literal('ListAgentsResponse')
        .describe('Type of the list agents response object'),
    agents: z.array(AgentSchema),
    next_token: z.string().nullable(),
}).register(dsbunnyRegistry, {
    id: 'ListAgentsResponseSchema',
    description: 'Agent enumeration response schema',
});
export const GetAgentSuggestionsResponseSchema = z.object({
    '@type': z.literal('GetAgentSuggestionsResponse').optional()
        .describe('Type of the get agent suggestions response object'),
    c: z.string()
        .describe('Agent name auto-complete for given prefix'),
    s: z.array(z.string())
        .describe('Agent name suggestions for given input'),
}).register(dsbunnyRegistry, {
    id: 'GetAgentSuggestionsResponseSchema',
    description: 'Get agent suggestions response schema',
});
export const GetAgentAvailabilityResponseSchema = z.object({
    '@type': z.literal('GetAgentAvailabilityResponse').optional()
        .describe('Type of the get agent availability response object'),
    is_available: z.boolean()
        .describe('Indicates if the agent name is available'),
}).register(dsbunnyRegistry, {
    id: 'GetAgentAvailabilityResponseSchema',
    description: 'Get agent availability response schema',
});
export const UpdateAgentBodySchema = z.object({
    '@type': z.literal('UpdateAgentBody')
        .describe('Type of the update agent body object'),
    agent_data: AgentBaseSchema,
}).register(dsbunnyRegistry, {
    id: 'UpdateAgentBodySchema',
    description: 'Agent update body schema',
});
export const UpdateAgentResponseSchema = z.object({
    '@type': z.literal('UpdateAgentResponse')
        .describe('Type of the update agent response object'),
    agent: AgentSchema,
}).register(dsbunnyRegistry, {
    id: 'UpdateAgentResponseSchema',
    description: 'Agent update response schema',
});
export const PatchAgentBodySchema = z.object({
    '@type': z.literal('PatchAgentBody')
        .describe('Type of the patch agent body object'),
    patch_operations: z.array(JsonPatchOperationSchema).max(50),
}).register(dsbunnyRegistry, {
    id: 'PatchAgentBodySchema',
    description: 'Agent patch body schema',
});
export const PatchAgentResponseSchema = z.object({
    '@type': z.literal('PatchAgentResponse')
        .describe('Type of the patch agent response object'),
    agent: AgentSchema,
}).register(dsbunnyRegistry, {
    id: 'PatchAgentResponseSchema',
    description: 'Agent patch response schema',
});
export const GetAgentResponseSchema = z.object({
    '@type': z.literal('GetAgentResponse')
        .describe('Type of the get agent response object'),
    agent: AgentSchema,
}).register(dsbunnyRegistry, {
    id: 'GetAgentResponseSchema',
    description: 'Agent retrieval response schema',
});
export const UpdateAgentStateBodySchema = z.object({
    '@type': z.literal('UpdateAgentStateBody')
        .describe('Type of the update agent state body object'),
    agent_state: AgentStateBaseSchema,
}).register(dsbunnyRegistry, {
    id: 'UpdateAgentStateBodySchema',
    description: 'Agent state body schema',
});
export const UpdateAgentStateResponseSchema = z.object({
    '@type': z.literal('UpdateAgentStateResponse')
        .describe('Type of the update agent state response object'),
    agent_state: AgentStateSchema,
}).register(dsbunnyRegistry, {
    id: 'UpdateAgentStateResponseSchema',
    description: 'Agent state response schema',
});
export const PatchAgentStateBodySchema = z.object({
    '@type': z.literal('PatchAgentStateBody')
        .describe('Type of the patch agent state body object'),
    patch_operations: z.array(JsonPatchOperationSchema).max(50),
}).register(dsbunnyRegistry, {
    id: 'PatchAgentStateBodySchema',
    description: 'Agent state patch body schema',
});
export const PatchAgentStateResponseSchema = z.object({
    '@type': z.literal('PatchAgentStateResponse')
        .describe('Type of the patch agent state response object'),
    agent_state: AgentStateSchema,
}).register(dsbunnyRegistry, {
    id: 'PatchAgentStateResponseSchema',
    description: 'Agent state patch response schema',
});
export const GetAgentStateResponseSchema = z.object({
    '@type': z.literal('GetAgentStateResponse')
        .describe('Type of the get agent state response object'),
    agent_state: AgentStateSchema,
}).register(dsbunnyRegistry, {
    id: 'GetAgentStateResponseSchema',
    description: 'Agent state retrieval response schema',
});
export const GetAgentStatusResponseSchema = z.object({
    '@type': z.literal('GetAgentStatusResponse')
        .describe('Type of the get agent status response object'),
    agent_status: AgentStatusSchema,
}).register(dsbunnyRegistry, {
    id: 'GetAgentStatusResponseSchema',
    description: 'Agent status retrieval response schema',
});
export const UpdateAgentStatusBodySchema = z.object({
    '@type': z.literal('UpdateAgentStatusBody')
        .describe('Type of the update agent status body object'),
    agent_status: AgentStatusBaseSchema,
}).register(dsbunnyRegistry, {
    id: 'UpdateAgentStatusBodySchema',
    description: 'Agent status body schema',
});
export const UpdateAgentStatusResponseSchema = z.object({
    '@type': z.literal('UpdateAgentStatusResponse')
        .describe('Type of the update agent status response object'),
    agent_status: AgentStatusSchema,
}).register(dsbunnyRegistry, {
    id: 'UpdateAgentStatusResponseSchema',
    description: 'Agent status response schema',
});
export const PatchAgentStatusBodySchema = z.object({
    '@type': z.literal('PatchAgentStatusBody')
        .describe('Type of the patch agent status body object'),
    patch_operations: z.array(JsonPatchOperationSchema).max(50),
}).register(dsbunnyRegistry, {
    id: 'PatchAgentStatusBodySchema',
    description: 'Agent status patch body schema',
});
export const PatchAgentStatusResponseSchema = z.object({
    '@type': z.literal('PatchAgentStatusResponse')
        .describe('Type of the patch agent status response object'),
    agent_status: AgentStatusSchema,
}).register(dsbunnyRegistry, {
    id: 'PatchAgentStatusResponseSchema',
    description: 'Agent status patch response schema',
});
// #endregion
// #region API
export const RmmBodySchema = z.union([
    UpdateAgentBodySchema,
    PatchAgentBodySchema,
    UpdateAgentStateBodySchema,
    PatchAgentStateBodySchema,
    UpdateAgentStatusBodySchema,
    PatchAgentStatusBodySchema,
    CreateDeviceBodySchema,
    CreateDeviceAgentBodySchema,
    PatchDeviceBodySchema,
    PatchDeviceStateBodySchema,
    UpdateDeviceStateBodySchema,
    UpdateDeviceStatusBodySchema,
    PatchDeviceStatusBodySchema,
]).register(dsbunnyRegistry, {
    id: 'RmmBodySchema',
    description: 'RMM body schema',
});
export const RmmResponseSchema = z.union([
    ListDevicesResponseSchema,
    GetDeviceSuggestionsResponseSchema,
    GetDeviceAvailabilityResponseSchema,
    GetDeviceResponseSchema,
    PatchDeviceResponseSchema,
    GetDeviceStateResponseSchema,
    UpdateDeviceStateResponseSchema,
    PatchDeviceStateResponseSchema,
    GetDeviceStatusResponseSchema,
    UpdateDeviceStatusResponseSchema,
    PatchDeviceStatusResponseSchema,
    CreateDeviceResponseSchema,
    CreateDeviceAgentResponseSchema,
    ListAgentsResponseSchema,
    GetAgentSuggestionsResponseSchema,
    GetAgentAvailabilityResponseSchema,
    UpdateAgentResponseSchema,
    PatchAgentResponseSchema,
    GetAgentResponseSchema,
    UpdateAgentStateResponseSchema,
    PatchAgentStateResponseSchema,
    GetAgentStateResponseSchema,
    GetAgentStatusResponseSchema,
    UpdateAgentStatusResponseSchema,
    PatchAgentStatusResponseSchema,
    ErrorResponseSchema,
]).register(dsbunnyRegistry, {
    id: 'RmmResponseSchema',
    description: 'RMM response schema',
});
// #endregion
export const AgentIdParamsSchema = z.object({
    agent_id: z.string(),
}).register(dsbunnyRegistry, {
    id: 'AgentIdParamsSchema',
    description: 'AgentIdParams schema',
});
export const DeviceIdParamsSchema = z.object({
    device_id: z.string(),
}).register(dsbunnyRegistry, {
    id: 'DeviceIdParamsSchema',
    description: 'DeviceIdParams schema',
});
export const ListAgentsQuerySchema = z.object({
    max_results: z.string().optional(),
    next_token: z.string().optional(),
    sort_by: z.string().optional(),
    sort_dir: z.string().optional(),
}).extend({
    id: z.array(z.string()).optional(),
    q: z.string().optional(),
    tags: z.array(z.string()).optional(),
    uri: z.string().optional(),
    status: z.string().optional(),
    projection: z.array(z.string()).optional(),
}).register(dsbunnyRegistry, {
    id: 'ListAgentsQuerySchema',
    description: 'ListAgentsQuery schema',
});
export const GetAgentQuerySchema = z.object({
    projection: z.array(z.string()).optional(),
}).register(dsbunnyRegistry, {
    id: 'GetAgentQuerySchema',
    description: 'GetAgentQuery schema',
});
export const GetAgentSuggestionsQuerySchema = z.object({
    q: z.string(),
    uri: z.string().optional(),
}).register(dsbunnyRegistry, {
    id: 'GetAgentSuggestionsQuerySchema',
    description: 'GetAgentSuggestionsQuery schema',
});
export const GetAgentAvailabilityQuerySchema = z.object({
    name: z.string(),
    uri: z.string().optional(),
}).register(dsbunnyRegistry, {
    id: 'GetAgentAvailabilityQuerySchema',
    description: 'GetAgentAvailabilityQuery schema',
});
export const ListDevicesQuerySchema = z.object({
    max_results: z.string().optional(),
    next_token: z.string().optional(),
    sort_by: z.string().optional(),
    sort_dir: z.string().optional(),
}).extend({
    device_id: z.array(z.string()).optional(),
    q: z.string().optional(),
    tags: z.array(z.string()).optional(),
    status: z.string().optional(),
    projection: z.array(z.string()).optional(),
}).register(dsbunnyRegistry, {
    id: 'ListDevicesQuerySchema',
    description: 'ListDevicesQuery schema',
});
export const GetDeviceQuerySchema = z.object({
    projection: z.array(z.string()).optional(),
    max_results: z.string().optional(),
    next_token: z.string().optional(),
}).register(dsbunnyRegistry, {
    id: 'GetDeviceQuerySchema',
    description: 'GetDeviceQuery schema',
});
export const GetDeviceSuggestionsQuerySchema = z.object({
    q: z.string(),
}).register(dsbunnyRegistry, {
    id: 'GetDeviceSuggestionsQuerySchema',
    description: 'GetDeviceSuggestionsQuery schema',
});
export const GetDeviceAvailabilityQuerySchema = z.object({
    name: z.string(),
}).register(dsbunnyRegistry, {
    id: 'GetDeviceAvailabilityQuerySchema',
    description: 'GetDeviceAvailabilityQuery schema',
});
export const DesiredStateEventsQuerySchema = z.object({
    token: z.string(),
}).register(dsbunnyRegistry, {
    id: 'DesiredStateEventsQuerySchema',
    description: 'DesiredStateEventsQuery schema',
});
export const RmmPingResponseSchema = z.object({
    ping: z.literal('pong'),
    timestamp: z.iso.datetime()
}).register(dsbunnyRegistry, {
    id: 'RmmPingResponseSchema',
    description: 'RMM ping response schema',
});
//# sourceMappingURL=api.schema.js.map