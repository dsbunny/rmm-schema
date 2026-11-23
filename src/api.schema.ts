// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab
// `@type` field is optional for requests with no other required fields.

import * as z from "zod";
import { dsbunnyRegistry } from '@dsbunny/zod-registry';
import { ErrorResponseSchema } from "@dsbunny/error-schema";
import { JsonPatchOperationSchema } from '@dsbunny/patch-schema';
import {
	DeviceSchema,
	DeviceBaseSchema,
	DeviceRegistrationSchema,
	DeviceStateSchema,
	DeviceStateBaseSchema,
	DeviceStatusSchema,
	DeviceStatusBaseSchema,
} from './device.schema.js';
import {
	AgentSchema,
	AgentBaseSchema,
	AgentRegistrationSchema,
	AgentStateSchema,
	AgentStateBaseSchema,
	AgentStatusSchema,
	AgentStatusBaseSchema,
} from './agent.schema.js';

// #region Devices
export const ListDevicesRequestSchema = z.object({
	'@type': z.literal('ListDevicesRequest')
		.describe('Type of the list devices request object'),
}).optional().register(dsbunnyRegistry, {
	id: 'ListDevicesRequestSchema',
	description: 'The request schema for listing devices',
});
export type ListDevicesRequest = z.infer<typeof ListDevicesRequestSchema>;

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
export type ListDevicesResponse = z.infer<typeof ListDevicesResponseSchema>;

export const GetDeviceSuggestionsRequestSchema = z.object({
	'@type': z.literal('GetDeviceSuggestionsRequest')
		.describe('Type of the get device suggestions request object'),
}).optional().register(dsbunnyRegistry, {
	id: 'GetDeviceSuggestionsRequestSchema',
	description: 'The request schema for getting device suggestions',
});
export type GetDeviceSuggestionsRequest = z.infer<typeof GetDeviceSuggestionsRequestSchema>;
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
export type GetDeviceSuggestionsResponse = z.infer<typeof GetDeviceSuggestionsResponseSchema>;

export const GetDeviceAvailabilityRequestSchema = z.object({
	'@type': z.literal('GetDeviceAvailabilityRequest')
		.describe('Type of the get device availability request object'),
}).optional().register(dsbunnyRegistry, {
	id: 'GetDeviceAvailabilityRequestSchema',
	description: 'Get device availability request schema',
});
export type GetDeviceAvailabilityRequest = z.infer<typeof GetDeviceAvailabilityRequestSchema>;
export const GetDeviceAvailabilityResponseSchema = z.object({
	'@type': z.literal('GetDeviceAvailabilityResponse')
		.describe('Type of the get device availability response object'),
	is_available: z.boolean()
		.describe('Indicates if the device name is available'),
}).register(dsbunnyRegistry, {
	id: 'GetDeviceAvailabilityResponseSchema',
	description: 'Get device availability response schema',
});
export type GetDeviceAvailabilityResponse = z.infer<typeof GetDeviceAvailabilityResponseSchema>;

export const GetDeviceRequestSchema = z.object({
	'@type': z.literal('GetDeviceRequest')
		.describe('Type of the get device request object'),
}).optional().register(dsbunnyRegistry, {
	id: 'GetDeviceRequestSchema',
	description: 'Device retrieval request schema',
});
export type GetDeviceRequest = z.infer<typeof GetDeviceRequestSchema>;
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
export type GetDeviceResponse = z.infer<typeof GetDeviceResponseSchema>;

export const PatchDeviceBodySchema = z.object({
	'@type': z.literal('PatchDeviceRequest')
		.describe('Type of the patch device request object'),
	patch_operations: z.array(JsonPatchOperationSchema).max(50)
		.describe('The list of JSON patch operations to apply to the device'),
}).register(dsbunnyRegistry, {
	id: 'PatchDeviceRequestSchema',
	description: 'Device patch request schema',
});
export type PatchDeviceBody = z.infer<typeof PatchDeviceBodySchema>;
/** @deprecated Use PatchDeviceBodySchema. */
export const PatchDeviceRequestSchema = PatchDeviceBodySchema;
/** @deprecated Use PatchDeviceBody. */
export type PatchDeviceRequest = PatchDeviceBody;
export const PatchDeviceResponseSchema = z.object({
	'@type': z.literal('PatchDeviceResponse')
		.describe('Type of the patch device response object'),
	device: DeviceSchema,
}).register(dsbunnyRegistry, {
	id: 'PatchDeviceResponseSchema',
	description: 'Device patch response schema',
});
export type PatchDeviceResponse = z.infer<typeof PatchDeviceResponseSchema>;

export const GetDeviceStateRequestSchema = z.object({
	'@type': z.literal('GetDeviceStateRequest')
		.describe('Type of the get device state request object'),
}).optional().register(dsbunnyRegistry, {
	id: 'GetDeviceStateRequestSchema',
	description: 'Device state retrieval request schema',
});
export type GetDeviceStateRequest = z.infer<typeof GetDeviceStateRequestSchema>;
export const GetDeviceStateResponseSchema = z.object({
	'@type': z.literal('GetDeviceStateResponse')
		.describe('Type of the get device state response object'),
	device_state: DeviceStateSchema,
}).register(dsbunnyRegistry, {
	id: 'GetDeviceStateResponseSchema',
	description: 'Device state retrieval response schema',
});
export type GetDeviceStateResponse = z.infer<typeof GetDeviceStateResponseSchema>;

export const UpdateDeviceStateBodySchema = z.object({
	'@type': z.literal('UpdateDeviceStateRequest')
		.describe('Type of the update device state request object'),
	device_state: DeviceStateBaseSchema,
}).register(dsbunnyRegistry, {
	id: 'UpdateDeviceStateRequestSchema',
	description: 'Device state request schema',
});
export type UpdateDeviceStateBody = z.infer<typeof UpdateDeviceStateBodySchema>;
/** @deprecated Use UpdateDeviceStateBodySchema. */
export const UpdateDeviceStateRequestSchema = UpdateDeviceStateBodySchema;
/** @deprecated Use UpdateDeviceStateBody. */
export type UpdateDeviceStateRequest = UpdateDeviceStateBody;
export const UpdateDeviceStateResponseSchema = z.object({
	'@type': z.literal('UpdateDeviceStateResponse')
		.describe('Type of the update device state response object'),
	device_state: DeviceStateSchema,
}).register(dsbunnyRegistry, {
	id: 'UpdateDeviceStateResponseSchema',
	description: 'Device state response schema',
});
export type UpdateDeviceStateResponse = z.infer<typeof UpdateDeviceStateResponseSchema>;

export const PatchDeviceStateBodySchema = z.object({
	'@type': z.literal('PatchDeviceStateRequest')
		.describe('Type of the patch device state request object'),
	patch_operations: z.array(JsonPatchOperationSchema).max(50),
}).register(dsbunnyRegistry, {
	id: 'PatchDeviceStateRequestSchema',
	description: 'Device state patch request schema',
});
export type PatchDeviceStateBody = z.infer<typeof PatchDeviceStateBodySchema>;
/** @deprecated Use PatchDeviceStateBodySchema. */
export const PatchDeviceStateRequestSchema = PatchDeviceStateBodySchema;
/** @deprecated Use PatchDeviceStateBody. */
export type PatchDeviceStateRequest = PatchDeviceStateBody;
export const PatchDeviceStateResponseSchema = z.object({
	'@type': z.literal('PatchDeviceStateResponse')
		.describe('Type of the patch device state response object'),
	device_state: DeviceStateSchema,
}).register(dsbunnyRegistry, {
	id: 'PatchDeviceStateResponseSchema',
	description: 'Device state patch response schema',
});
export type PatchDeviceStateResponse = z.infer<typeof PatchDeviceStateResponseSchema>;

export const GetDeviceStatusRequestSchema = z.object({
	'@type': z.literal('GetDeviceStatusRequest')
		.describe('Type of the get device status request object'),
}).optional().register(dsbunnyRegistry, {
	id: 'GetDeviceStatusRequestSchema',
	description: 'Device status retrieval request schema',
});
export type GetDeviceStatusRequest = z.infer<typeof GetDeviceStatusRequestSchema>;
export const GetDeviceStatusResponseSchema = z.object({
	'@type': z.literal('GetDeviceStatusResponse')
		.describe('Type of the get device status response object'),
	device_status: DeviceStatusSchema,
}).register(dsbunnyRegistry, {
	id: 'GetDeviceStatusResponseSchema',
	description: 'Device status retrieval response schema',
});
export type GetDeviceStatusResponse = z.infer<typeof GetDeviceStatusResponseSchema>;

export const UpdateDeviceStatusBodySchema = z.object({
	'@type': z.literal('UpdateDeviceStatusRequest')
		.describe('Type of the update device status request object'),
	device_status: DeviceStatusBaseSchema,
}).register(dsbunnyRegistry, {
	id: 'UpdateDeviceStatusRequestSchema',
	description: 'Device status request schema',
});
export type UpdateDeviceStatusBody = z.infer<typeof UpdateDeviceStatusBodySchema>;
/** @deprecated Use UpdateDeviceStatusBodySchema. */
export const UpdateDeviceStatusRequestSchema = UpdateDeviceStatusBodySchema;
/** @deprecated Use UpdateDeviceStatusBody. */
export type UpdateDeviceStatusRequest = UpdateDeviceStatusBody;
export const UpdateDeviceStatusResponseSchema = z.object({
	'@type': z.literal('UpdateDeviceStatusResponse')
		.describe('Type of the update device status response object'),
	device_status: DeviceStatusSchema,
}).register(dsbunnyRegistry, {
	id: 'UpdateDeviceStatusResponseSchema',
	description: 'Device status response schema',
});
export type UpdateDeviceStatusResponse = z.infer<typeof UpdateDeviceStatusResponseSchema>;

export const PatchDeviceStatusBodySchema = z.object({
	'@type': z.literal('PatchDeviceStatusRequest')
		.describe('Type of the patch device status request object'),
	patch_operations: z.array(JsonPatchOperationSchema).max(50),
}).register(dsbunnyRegistry, {
	id: 'PatchDeviceStatusRequestSchema',
	description: 'Device status patch request schema',
});
export type PatchDeviceStatusBody = z.infer<typeof PatchDeviceStatusBodySchema>;
/** @deprecated Use PatchDeviceStatusBodySchema. */
export const PatchDeviceStatusRequestSchema = PatchDeviceStatusBodySchema;
/** @deprecated Use PatchDeviceStatusBody. */
export type PatchDeviceStatusRequest = PatchDeviceStatusBody;
export const PatchDeviceStatusResponseSchema = z.object({
	'@type': z.literal('PatchDeviceStatusResponse')
		.describe('Type of the patch device status response object'),
	device_status: DeviceStatusSchema,
}).register(dsbunnyRegistry, {
	id: 'PatchDeviceStatusResponseSchema',
	description: 'Device status patch response schema',
});
export type PatchDeviceStatusResponse = z.infer<typeof PatchDeviceStatusResponseSchema>;

export const CreateDeviceBodySchema = z.object({
	'@type': z.literal('CreateDeviceRequest')
		.describe('Type of the create device request object'),
	device_data: DeviceBaseSchema.omit({ user_tags: true, system_tags: true }),
}).register(dsbunnyRegistry, {
	id: 'CreateDeviceRequestSchema',
	description: 'Create device request schema',
});
export type CreateDeviceBody = z.infer<typeof CreateDeviceBodySchema>;
/** @deprecated Use CreateDeviceBodySchema. */
export const CreateDeviceRequestSchema = CreateDeviceBodySchema;
/** @deprecated Use CreateDeviceBody. */
export type CreateDeviceRequest = CreateDeviceBody;
export const CreateDeviceResponseSchema = z.object({
	'@type': z.literal('CreateDeviceResponse')
		.describe('Type of the create device response object'),
	device_registration: DeviceRegistrationSchema,
}).register(dsbunnyRegistry, {
	id: 'CreateDeviceResponseSchema',
	description: 'Create device response schema',
});
export type CreateDeviceResponse = z.infer<typeof CreateDeviceResponseSchema>;

export const CreateDeviceAgentBodySchema = z.object({
	'@type': z.literal('CreateDeviceAgentRequest')
		.describe('Type of the create device agent request object'),
	agent_data: AgentBaseSchema,
}).register(dsbunnyRegistry, {
	id: 'CreateDeviceAgentRequestSchema',
	description: 'Create device agent request schema',
});
export type CreateDeviceAgentBody = z.infer<typeof CreateDeviceAgentBodySchema>;
/** @deprecated Use CreateDeviceAgentBodySchema. */
export const CreateDeviceAgentRequestSchema = CreateDeviceAgentBodySchema;
/** @deprecated Use CreateDeviceAgentBody. */
export type CreateDeviceAgentRequest = CreateDeviceAgentBody;
export const CreateDeviceAgentResponseSchema = z.object({
	'@type': z.literal('CreateDeviceAgentResponse')
		.describe('Type of the create device agent response object'),
	agent_registration: AgentRegistrationSchema,
}).register(dsbunnyRegistry, {
	id: 'CreateDeviceAgentResponseSchema',
	description: 'Create device agent response schema',
});
export type CreateDeviceAgentResponse = z.infer<typeof CreateDeviceAgentResponseSchema>;
// #endregion

// #region Agents
export const ListAgentsRequestSchema = z.object({
	'@type': z.literal('ListAgentsRequest')
		.describe('Type of the list agents request object'),
}).optional().register(dsbunnyRegistry, {
	id: 'ListAgentsRequestSchema',
	description: 'Agent enumeration request schema',
});
export type ListAgentsRequest = z.infer<typeof ListAgentsRequestSchema>;
export const ListAgentsResponseSchema = z.object({
	'@type': z.literal('ListAgentsResponse')
		.describe('Type of the list agents response object'),
	agents: z.array(AgentSchema),
	next_token: z.string().nullable(),
}).register(dsbunnyRegistry, {
	id: 'ListAgentsResponseSchema',
	description: 'Agent enumeration response schema',
});
export type ListAgentsResponse = z.infer<typeof ListAgentsResponseSchema>;

export const GetAgentSuggestionsRequestSchema = z.object({
	'@type': z.literal('GetAgentSuggestionsRequest')
		.describe('Type of the get agent suggestions request object'),
}).optional().register(dsbunnyRegistry, {
	id: 'GetAgentSuggestionsRequestSchema',
	description: 'Get agent suggestions request schema',
});
export type GetAgentSuggestionsRequest = z.infer<typeof GetAgentSuggestionsRequestSchema>;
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
export type GetAgentSuggestionsResponse = z.infer<typeof GetAgentSuggestionsResponseSchema>;

export const GetAgentAvailabilityRequestSchema = z.object({
	'@type': z.literal('GetAgentAvailabilityRequest')
		.describe('Type of the get agent availability request object'),
}).optional().register(dsbunnyRegistry, {
	id: 'GetAgentAvailabilityRequestSchema',
	description: 'Get agent availability request schema',
});
export type GetAgentAvailabilityRequest = z.infer<typeof GetAgentAvailabilityRequestSchema>;
export const GetAgentAvailabilityResponseSchema = z.object({
	'@type': z.literal('GetAgentAvailabilityResponse').optional()
		.describe('Type of the get agent availability response object'),
	is_available: z.boolean()
		.describe('Indicates if the agent name is available'),
}).register(dsbunnyRegistry, {
	id: 'GetAgentAvailabilityResponseSchema',
	description: 'Get agent availability response schema',
});
export type GetAgentAvailabilityResponse = z.infer<typeof GetAgentAvailabilityResponseSchema>;

export const UpdateAgentBodySchema = z.object({
	'@type': z.literal('UpdateAgentRequest')
		.describe('Type of the update agent request object'),
	agent_data: AgentBaseSchema,
}).register(dsbunnyRegistry, {
	id: 'UpdateAgentRequestSchema',
	description: 'Agent update request schema',
});
export type UpdateAgentBody = z.infer<typeof UpdateAgentBodySchema>;
/** @deprecated Use UpdateAgentBodySchema. */
export const UpdateAgentRequestSchema = UpdateAgentBodySchema;
/** @deprecated Use UpdateAgentBody. */
export type UpdateAgentRequest = UpdateAgentBody;
export const UpdateAgentResponseSchema = z.object({
	'@type': z.literal('UpdateAgentResponse')
		.describe('Type of the update agent response object'),
	agent: AgentSchema,
}).register(dsbunnyRegistry, {
	id: 'UpdateAgentResponseSchema',
	description: 'Agent update response schema',
});
export type UpdateAgentResponse = z.infer<typeof UpdateAgentResponseSchema>;

export const PatchAgentBodySchema = z.object({
	'@type': z.literal('PatchAgentRequest')
		.describe('Type of the patch agent request object'),
	patch_operations: z.array(JsonPatchOperationSchema).max(50),
}).register(dsbunnyRegistry, {
	id: 'PatchAgentRequestSchema',
	description: 'Agent patch request schema',
});
export type PatchAgentBody = z.infer<typeof PatchAgentBodySchema>;
/** @deprecated Use PatchAgentBodySchema. */
export const PatchAgentRequestSchema = PatchAgentBodySchema;
/** @deprecated Use PatchAgentBody. */
export type PatchAgentRequest = PatchAgentBody;
export const PatchAgentResponseSchema = z.object({
	'@type': z.literal('PatchAgentResponse')
		.describe('Type of the patch agent response object'),
	agent: AgentSchema,
}).register(dsbunnyRegistry, {
	id: 'PatchAgentResponseSchema',
	description: 'Agent patch response schema',
});
export type PatchAgentResponse = z.infer<typeof PatchAgentResponseSchema>;

export const GetAgentRequestSchema = z.object({
	'@type': z.literal('GetAgentRequest')
		.describe('Type of the get agent request object'),
}).optional().register(dsbunnyRegistry, {
	id: 'GetAgentRequestSchema',
	description: 'Agent retrieval request schema',
});
export type GetAgentRequest = z.infer<typeof GetAgentRequestSchema>;
export const GetAgentResponseSchema = z.object({
	'@type': z.literal('GetAgentResponse')
		.describe('Type of the get agent response object'),
	agent: AgentSchema,
}).register(dsbunnyRegistry, {
	id: 'GetAgentResponseSchema',
	description: 'Agent retrieval response schema',
});
export type GetAgentResponse = z.infer<typeof GetAgentResponseSchema>;

export const UpdateAgentStateBodySchema = z.object({
	'@type': z.literal('UpdateAgentStateRequest')
		.describe('Type of the update agent state request object'),
	agent_state: AgentStateBaseSchema,
}).register(dsbunnyRegistry, {
	id: 'UpdateAgentStateRequestSchema',
	description: 'Agent state request schema',
});
export type UpdateAgentStateBody = z.infer<typeof UpdateAgentStateBodySchema>;
/** @deprecated Use UpdateAgentStateBodySchema. */
export const UpdateAgentStateRequestSchema = UpdateAgentStateBodySchema;
/** @deprecated Use UpdateAgentStateBody. */
export type UpdateAgentStateRequest = UpdateAgentStateBody;
export const UpdateAgentStateResponseSchema = z.object({
	'@type': z.literal('UpdateAgentStateResponse')
		.describe('Type of the update agent state response object'),
	agent_state: AgentStateSchema,
}).register(dsbunnyRegistry, {
	id: 'UpdateAgentStateResponseSchema',
	description: 'Agent state response schema',
});
export type UpdateAgentStateResponse = z.infer<typeof UpdateAgentStateResponseSchema>;

export const PatchAgentStateBodySchema = z.object({
	'@type': z.literal('PatchAgentStateRequest')
		.describe('Type of the patch agent state request object'),
	patch_operations: z.array(JsonPatchOperationSchema).max(50),
}).register(dsbunnyRegistry, {
	id: 'PatchAgentStateRequestSchema',
	description: 'Agent state patch request schema',
});
export type PatchAgentStateBody = z.infer<typeof PatchAgentStateBodySchema>;
/** @deprecated Use PatchAgentStateBodySchema. */
export const PatchAgentStateRequestSchema = PatchAgentStateBodySchema;
/** @deprecated Use PatchAgentStateBody. */
export type PatchAgentStateRequest = PatchAgentStateBody;
export const PatchAgentStateResponseSchema = z.object({
	'@type': z.literal('PatchAgentStateResponse')
		.describe('Type of the patch agent state response object'),
	agent_state: AgentStateSchema,
}).register(dsbunnyRegistry, {
	id: 'PatchAgentStateResponseSchema',
	description: 'Agent state patch response schema',
});
export type PatchAgentStateResponse = z.infer<typeof PatchAgentStateResponseSchema>;

export const GetAgentStateRequestSchema = z.object({
	'@type': z.literal('GetAgentStateRequest')
		.describe('Type of the get agent state request object'),
}).optional().register(dsbunnyRegistry, {
	id: 'GetAgentStateRequestSchema',
	description: 'Agent state retrieval request schema',
});
export type GetAgentStateRequest = z.infer<typeof GetAgentStateRequestSchema>;
export const GetAgentStateResponseSchema = z.object({
	'@type': z.literal('GetAgentStateResponse')
		.describe('Type of the get agent state response object'),
	agent_state: AgentStateSchema,
}).register(dsbunnyRegistry, {
	id: 'GetAgentStateResponseSchema',
	description: 'Agent state retrieval response schema',
});
export type GetAgentStateResponse = z.infer<typeof GetAgentStateResponseSchema>;

export const GetAgentStatusRequestSchema = z.object({
	'@type': z.literal('GetAgentStatusRequest')
		.describe('Type of the get agent status request object'),
}).optional().register(dsbunnyRegistry, {
	id: 'GetAgentStatusRequestSchema',
	description: 'Agent status retrieval request schema',
});
export type GetAgentStatusRequest = z.infer<typeof GetAgentStatusRequestSchema>;
export const GetAgentStatusResponseSchema = z.object({
	'@type': z.literal('GetAgentStatusResponse')
		.describe('Type of the get agent status response object'),
	agent_status: AgentStatusSchema,
}).register(dsbunnyRegistry, {
	id: 'GetAgentStatusResponseSchema',
	description: 'Agent status retrieval response schema',
});
export type GetAgentStatusResponse = z.infer<typeof GetAgentStatusResponseSchema>;

export const UpdateAgentStatusBodySchema = z.object({
	'@type': z.literal('UpdateAgentStatusRequest')
		.describe('Type of the update agent status request object'),
	agent_status: AgentStatusBaseSchema,
}).register(dsbunnyRegistry, {
	id: 'UpdateAgentStatusRequestSchema',
	description: 'Agent status request schema',
});
export type UpdateAgentStatusBody = z.infer<typeof UpdateAgentStatusBodySchema>;
/** @deprecated Use UpdateAgentStatusBodySchema. */
export const UpdateAgentStatusRequestSchema = UpdateAgentStatusBodySchema;
/** @deprecated Use UpdateAgentStatusBody. */
export type UpdateAgentStatusRequest = UpdateAgentStatusBody;
export const UpdateAgentStatusResponseSchema = z.object({
	'@type': z.literal('UpdateAgentStatusResponse')
		.describe('Type of the update agent status response object'),
	agent_status: AgentStatusSchema,
}).register(dsbunnyRegistry, {
	id: 'UpdateAgentStatusResponseSchema',
	description: 'Agent status response schema',
});
export type UpdateAgentStatusResponse = z.infer<typeof UpdateAgentStatusResponseSchema>;

export const PatchAgentStatusBodySchema = z.object({
	'@type': z.literal('PatchAgentStatusRequest')
		.describe('Type of the patch agent status request object'),
	patch_operations: z.array(JsonPatchOperationSchema).max(50),
}).register(dsbunnyRegistry, {
	id: 'PatchAgentStatusRequestSchema',
	description: 'Agent status patch request schema',
});
export type PatchAgentStatusBody = z.infer<typeof PatchAgentStatusBodySchema>;
/** @deprecated Use PatchAgentStatusBodySchema. */
export const PatchAgentStatusRequestSchema = PatchAgentStatusBodySchema;
/** @deprecated Use PatchAgentStatusBody. */
export type PatchAgentStatusRequest = PatchAgentStatusBody;
export const PatchAgentStatusResponseSchema = z.object({
	'@type': z.literal('PatchAgentStatusResponse')
		.describe('Type of the patch agent status response object'),
	agent_status: AgentStatusSchema,
}).register(dsbunnyRegistry, {
	id: 'PatchAgentStatusResponseSchema',
	description: 'Agent status patch response schema',
});
export type PatchAgentStatusResponse = z.infer<typeof PatchAgentStatusResponseSchema>;
// #endregion

// #region API
export const RmmRequestSchema = z.union([
	ListDevicesRequestSchema,
	GetDeviceSuggestionsRequestSchema,
	GetDeviceAvailabilityRequestSchema,
	GetDeviceRequestSchema,
	PatchDeviceBodySchema,
	GetDeviceStateRequestSchema,
	UpdateDeviceStateBodySchema,
	PatchDeviceStateBodySchema,
	GetDeviceStatusRequestSchema,
	UpdateDeviceStatusBodySchema,
	PatchDeviceStatusBodySchema,
	CreateDeviceBodySchema,
	CreateDeviceAgentBodySchema,
	ListAgentsRequestSchema,
	GetAgentSuggestionsRequestSchema,
	GetAgentAvailabilityRequestSchema,
	UpdateAgentBodySchema,
	PatchAgentBodySchema,
	GetAgentRequestSchema,
	UpdateAgentStateBodySchema,
	PatchAgentStateBodySchema,
	GetAgentStateRequestSchema,
	GetAgentStatusRequestSchema,
	UpdateAgentStatusBodySchema,
	PatchAgentStatusBodySchema,
]).register(dsbunnyRegistry, {
	id: 'RmmRequestSchema',
	description: 'RMM request schema',
});
export type RmmRequest = z.infer<typeof RmmRequestSchema>;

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
export type RmmResponse = z.infer<typeof RmmResponseSchema>;
// #endregion

export const AgentIdParamsSchema = z.object({ agentId: z.string() }).register(dsbunnyRegistry, {
	id: 'AgentIdParamsSchema',
	description: 'AgentIdParams schema',
});
export type AgentIdParams = z.infer<typeof AgentIdParamsSchema>;

export const DeviceIdParamsSchema = z.object({ deviceId: z.string() }).register(dsbunnyRegistry, {
	id: 'DeviceIdParamsSchema',
	description: 'DeviceIdParams schema',
});
export type DeviceIdParams = z.infer<typeof DeviceIdParamsSchema>;

export const ListAgentsQuerySchema = z.object({
	max_results: z.string().optional(),
	next_token: z.string().optional(),
	sort_by: z.string().optional(),
	sort_dir: z.string().optional(),
}).extend({
	id: z.array(z.string()).optional(), q: z.string().optional(), tags: z.array(z.string()).optional(),
	uri: z.string().optional(), status: z.string().optional(), projection: z.array(z.string()).optional(),
}).register(dsbunnyRegistry, {
	id: 'ListAgentsQuerySchema',
	description: 'ListAgentsQuery schema',
});
export type ListAgentsQuery = z.infer<typeof ListAgentsQuerySchema>;

export const GetAgentQuerySchema = z.object({ projection: z.array(z.string()).optional() }).register(dsbunnyRegistry, {
	id: 'GetAgentQuerySchema',
	description: 'GetAgentQuery schema',
});
export type GetAgentQuery = z.infer<typeof GetAgentQuerySchema>;

export const GetAgentSuggestionsQuerySchema = z.object({ q: z.string(), uri: z.string().optional() }).register(dsbunnyRegistry, {
	id: 'GetAgentSuggestionsQuerySchema',
	description: 'GetAgentSuggestionsQuery schema',
});
export type GetAgentSuggestionsQuery = z.infer<typeof GetAgentSuggestionsQuerySchema>;

export const GetAgentAvailabilityQuerySchema = z.object({ name: z.string(), uri: z.string().optional() }).register(dsbunnyRegistry, {
	id: 'GetAgentAvailabilityQuerySchema',
	description: 'GetAgentAvailabilityQuery schema',
});
export type GetAgentAvailabilityQuery = z.infer<typeof GetAgentAvailabilityQuerySchema>;

export const ListDevicesQuerySchema = z.object({
	max_results: z.string().optional(),
	next_token: z.string().optional(),
	sort_by: z.string().optional(),
	sort_dir: z.string().optional(),
}).extend({
	id: z.array(z.string()).optional(), deviceId: z.array(z.string()).optional(), q: z.string().optional(),
	tags: z.array(z.string()).optional(), status: z.string().optional(), projection: z.array(z.string()).optional(),
}).register(dsbunnyRegistry, {
	id: 'ListDevicesQuerySchema',
	description: 'ListDevicesQuery schema',
});
export type ListDevicesQuery = z.infer<typeof ListDevicesQuerySchema>;

export const GetDeviceQuerySchema = z.object({
	projection: z.array(z.string()).optional(),
	max_results: z.string().optional(),
	next_token: z.string().optional(),
}).register(dsbunnyRegistry, {
	id: 'GetDeviceQuerySchema',
	description: 'GetDeviceQuery schema',
});
export type GetDeviceQuery = z.infer<typeof GetDeviceQuerySchema>;

export const GetDeviceSuggestionsQuerySchema = z.object({ q: z.string() }).register(dsbunnyRegistry, {
	id: 'GetDeviceSuggestionsQuerySchema',
	description: 'GetDeviceSuggestionsQuery schema',
});
export type GetDeviceSuggestionsQuery = z.infer<typeof GetDeviceSuggestionsQuerySchema>;

export const GetDeviceAvailabilityQuerySchema = z.object({ name: z.string() }).register(dsbunnyRegistry, {
	id: 'GetDeviceAvailabilityQuerySchema',
	description: 'GetDeviceAvailabilityQuery schema',
});
export type GetDeviceAvailabilityQuery = z.infer<typeof GetDeviceAvailabilityQuerySchema>;

export const DesiredStateEventsQuerySchema = z.object({ token: z.string() }).register(dsbunnyRegistry, {
	id: 'DesiredStateEventsQuerySchema',
	description: 'DesiredStateEventsQuery schema',
});
export type DesiredStateEventsQuery = z.infer<typeof DesiredStateEventsQuerySchema>;

export const RmmPingResponseSchema = z.object({ ping: z.literal('pong'), timestamp: z.iso.datetime() }).register(dsbunnyRegistry, {
	id: 'RmmPingResponseSchema',
	description: 'RMM ping response schema',
});
export type RmmPingResponse = z.infer<typeof RmmPingResponseSchema>;
