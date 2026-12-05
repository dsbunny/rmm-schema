// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab

import * as z from "zod";
import { dsbunnyRegistry } from '@dsbunny/zod-registry';
import { URISchema } from '@dsbunny/net-schema';

export const AgentRegistrationSchema = z.object({
	'@type': z.literal('AgentRegistration')
		.describe('Type of the agent registration object'),
	tenant_id: z.string()
		.describe('The tenant ID of the agent'),
	device_id: z.uuid()
		.describe('The UUID of the host device'),
	agent_id: z.uuid()
		.describe('The UUID of the agent'),
	create_timestamp: z.iso.datetime()  // ISO 8601
		.describe('The ISO datetime of the agent creation'),
}).register(dsbunnyRegistry, {
	id: 'AgentRegistrationSchema',
	description: 'The registration schema of the agent',
});
export type AgentRegistration = z.infer<typeof AgentRegistrationSchema>;

export const AgentBaseSchema = z.object({
	'@type': z.string().default('AgentBase')
		.describe('Type of the base agent object'),
	name: z.string()
		.describe('The name of the agent'),
	user_tags: z.array(z.string()).max(64)
		.describe('The user tags of the agent'),
	system_tags: z.array(z.string()).max(64)
		.describe('The system tags of the agent'),
}).register(dsbunnyRegistry, {
	id: 'AgentBaseSchema',
	description: 'Base information of the agent',
});
export type AgentBase = z.infer<typeof AgentBaseSchema>;

export const AgentMetadataSchema = z.object({
	'@type': z.literal('AgentMetadata')
		.describe('Type of the agent metadata object'),
	tenant_id: z.string()
		.describe('The tenant ID of the agent'),
	device_id: z.uuid()
		.describe('The UUID of the host device'),
	agent_id: z.uuid()
		.describe('The UUID of the agent'),
	create_timestamp: z.iso.datetime()  // ISO 8601
		.describe('The ISO datetime of the agent creation'),
	modify_timestamp: z.iso.datetime()
		.describe('The ISO datetime of the agent modification'),
	is_deleted: z.boolean().default(false)
		.describe('The flag of the agent deletion'),
	is_in_desired_state: z.boolean().default(false)
		.describe('The flag indicating if the agent is in the desired state'),
	tags: z.array(z.string()).max(64)
		.describe('The tags of the agent'),
}).register(dsbunnyRegistry, {
	id: 'AgentMetadataSchema',
	description: 'The metadata of the agent',
});
export type AgentMetadata = z.infer<typeof AgentMetadataSchema>;

export const AgentStateMetadataSchema = z.object({
	'@type': z.literal('AgentStateMetadata')
		.describe('Type of the agent state metadata object'),
	create_timestamp: z.iso.datetime()  // ISO 8601
		.describe('The ISO datetime of the agent state creation'),
	modify_timestamp: z.iso.datetime()
		.describe('The ISO datetime of the agent state modification'),
	is_deleted: z.boolean().default(false)
		.describe('The flag of the agent state deletion'),
}).register(dsbunnyRegistry, {
	id: 'AgentStateMetadataSchema',
	description: 'The metadata of the agent state',
});
export type AgentStateMetadata = z.infer<typeof AgentStateMetadataSchema>;

export const AgentStatusMetadataSchema = AgentStateMetadataSchema.extend({
	'@type': z.literal('AgentStatusMetadata')
		.describe('Type of the agent status metadata object'),
}).register(dsbunnyRegistry, {
	id: 'AgentStatusMetadataSchema',
	description: 'The metadata of the agent status',
});
export type AgentStatusMetadata = z.infer<typeof AgentStatusMetadataSchema>;

export const AgentStateBaseSchema = z.object({
	'@type': z.string().default('AgentStateBase')
		.describe('Type of the base agent state object'),
	uri: URISchema.nullable()
		.describe('The URI of the agent'),
	pull_interval: z.number().nullable()
		.describe('The pull interval of the agent'),
	push_interval: z.number().nullable()
		.describe('The push interval of the agent'),
	min_backoff_interval: z.number().nullable()
		.describe('The minimum backoff interval of the agent'),
	max_backoff_interval: z.number().nullable()
		.describe('The maximum backoff interval of the agent'),
	detail: z.json()
		.describe('The detail of the agent state'),
}).register(dsbunnyRegistry, {
	id: 'AgentStateBaseSchema',
	description: 'The state of the agent',
});
export type AgentStateBase = z.infer<typeof AgentStateBaseSchema>;
export const AgentStateSchema = AgentStateBaseSchema.extend(AgentStateMetadataSchema.shape).extend({
	'@type': z.literal('AgentState')
		.describe('Type of the full agent state object'),
}).register(dsbunnyRegistry, {
	id: 'AgentStateSchema',
	description: 'The state of the agent with metadata',
});
export type AgentState = z.infer<typeof AgentStateSchema>;

export const AgentStatusBaseSchema = z.object({
	'@type': z.string().default('AgentStatusBase')
		.describe('Type of the base agent status object'),
	uri: URISchema.nullable()
		.describe('The URI of the agent'),
	detail: z.json()
		.describe('The detail of the agent status'),
	has_error: z.boolean().default(false)
		.describe('The flag of the device error'),
	error_stack: z.string().nullable()
		.describe('The stack of the device error'),
}).register(dsbunnyRegistry, {
	id: 'AgentStatusBaseSchema',
	description: 'The status of the agent',
});
export type AgentStatusBase = z.infer<typeof AgentStatusBaseSchema>;
export const AgentStatusSchema = AgentStatusBaseSchema.extend(AgentStatusMetadataSchema.shape).extend({
	'@type': z.literal('AgentStatus')
		.describe('Type of the full agent status object'),
}).register(dsbunnyRegistry, {
	id: 'AgentStatusSchema',
	description: 'The status of the agent with metadata',
});
export type AgentStatus = z.infer<typeof AgentStatusSchema>;

const AgentBaseWithMetadataSchema = AgentBaseSchema.extend(AgentMetadataSchema.shape).extend({
	'@type': z.string().default('AgentBaseWithMetadata')
		.describe('Type of the agent base with metadata object'),
}).register(dsbunnyRegistry, {
	id: 'AgentBaseWithMetadataSchema',
	description: 'The base information of the agent with metadata',
});
const AgentDesiredStateSchema = AgentStateBaseSchema.extend(AgentStateMetadataSchema.shape).extend({
	'@type': z.string().default('AgentDesiredState')
		.describe('Type of the desired state of the agent with metadata object'),
}).register(dsbunnyRegistry, {
	id: 'AgentDesiredStateSchema',
	description: 'The desired state of the agent with metadata',
});
const AgentRuntimeStateSchema = AgentStateBaseSchema.extend(AgentStateMetadataSchema.shape).extend({
	'@type': z.string().default('AgentRuntimeState')
		.describe('Type of the runtime state of the agent with metadata object'),
}).register(dsbunnyRegistry, {
	id: 'AgentRuntimeStateSchema',
	description: 'The runtime state of the agent with metadata',
});
const AgentRuntimeStatusSchema = AgentStatusBaseSchema.extend(AgentStatusMetadataSchema.shape).extend({
	'@type': z.string().default('AgentRuntimeStatus')
		.describe('Type of the runtime status of the agent with metadata object'),
}).register(dsbunnyRegistry, {
	id: 'AgentRuntimeStatusSchema',
	description: 'The runtime status of the agent with metadata',
});

export const AgentSchema = AgentBaseWithMetadataSchema.extend({
	'@type': z.string().default('Agent')
		.describe('Type of the full agent object'),
	desired_state: AgentDesiredStateSchema.nullable()
		.describe('The desired state of the agent'),
	runtime_state: AgentRuntimeStateSchema.nullable()
		.describe('The runtime state of the agent'),
	runtime_status: AgentRuntimeStatusSchema.nullable()
		.describe('The runtime status of the agent'),
}).register(dsbunnyRegistry, {
	id: 'AgentSchema',
	description: 'The agent with desired state, runtime state, and runtime status',
});
export type Agent = z.infer<typeof AgentSchema>;
