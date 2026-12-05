import * as z from "zod";
export declare const ListDevicesRequestSchema: z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"ListDevicesRequest">;
}, z.core.$strip>>;
export type ListDevicesRequest = z.infer<typeof ListDevicesRequestSchema>;
export declare const ListDevicesResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"ListDevicesResponse">;
    devices: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
            is_maintenance: z.ZodDefault<z.ZodBoolean>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
            is_maintenance: z.ZodDefault<z.ZodBoolean>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            user_agent: z.ZodNullable<z.ZodString>;
            device_memory: z.ZodNullable<z.ZodNumber>;
            hardware_concurrency: z.ZodNullable<z.ZodNumber>;
            vendor_webgl: z.ZodNullable<z.ZodString>;
            renderer_webgl: z.ZodNullable<z.ZodString>;
            screen_details: z.ZodNullable<z.ZodObject<{
                '@type': z.ZodLiteral<"ScreenDetails">;
                screens: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"ScreenDetailed">;
                    label: z.ZodString;
                    left: z.ZodNumber;
                    top: z.ZodNumber;
                    width: z.ZodNumber;
                    height: z.ZodNumber;
                    devicePixelRatio: z.ZodNumber;
                    orientation: z.ZodObject<{
                        '@type': z.ZodLiteral<"ScreenOrientation">;
                        angle: z.ZodNumber;
                        type: z.ZodString;
                    }, z.core.$strip>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            cool: z.ZodNullable<z.ZodObject<{
                '@type': z.ZodLiteral<"CoolReport">;
                eventHistory: z.ZodObject<{
                    '@type': z.ZodLiteral<"EventHistory">;
                    history_size: z.ZodNumber;
                    history_msgs_flushed: z.ZodNumber;
                    history: z.ZodArray<z.ZodObject<{
                        '@type': z.ZodLiteral<"HistoryEntry">;
                        index: z.ZodNumber;
                        status: z.ZodEnum<{
                            UP: "UP";
                            DOWN: "DOWN";
                        }>;
                        time: z.ZodString;
                        interval: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                objectOutage: z.ZodObject<{
                    '@type': z.ZodLiteral<"ObjectOutage">;
                    status: z.ZodEnum<{
                        UP: "UP";
                        DOWN: "DOWN";
                    }>;
                    time: z.ZodString;
                    aot: z.ZodNumber;
                    naf: z.ZodNumber;
                }, z.core.$strip>;
            }, z.core.$strip>>;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    agents: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        agent_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            detail: z.ZodJSONSchema;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>;
    next_token: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type ListDevicesResponse = z.infer<typeof ListDevicesResponseSchema>;
export declare const GetDeviceSuggestionsRequestSchema: z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceSuggestionsRequest">;
}, z.core.$strip>>;
export type GetDeviceSuggestionsRequest = z.infer<typeof GetDeviceSuggestionsRequestSchema>;
export declare const GetDeviceSuggestionsResponseSchema: z.ZodObject<{
    '@type': z.ZodOptional<z.ZodLiteral<"GetDeviceSuggestionsResponse">>;
    c: z.ZodString;
    s: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type GetDeviceSuggestionsResponse = z.infer<typeof GetDeviceSuggestionsResponseSchema>;
export declare const GetDeviceAvailabilityRequestSchema: z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceAvailabilityRequest">;
}, z.core.$strip>>;
export type GetDeviceAvailabilityRequest = z.infer<typeof GetDeviceAvailabilityRequestSchema>;
export declare const GetDeviceAvailabilityResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceAvailabilityResponse">;
    is_available: z.ZodBoolean;
}, z.core.$strip>;
export type GetDeviceAvailabilityResponse = z.infer<typeof GetDeviceAvailabilityResponseSchema>;
export declare const GetDeviceRequestSchema: z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceRequest">;
}, z.core.$strip>>;
export type GetDeviceRequest = z.infer<typeof GetDeviceRequestSchema>;
export declare const GetDeviceResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceResponse">;
    device: z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
            is_maintenance: z.ZodDefault<z.ZodBoolean>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
            is_maintenance: z.ZodDefault<z.ZodBoolean>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            user_agent: z.ZodNullable<z.ZodString>;
            device_memory: z.ZodNullable<z.ZodNumber>;
            hardware_concurrency: z.ZodNullable<z.ZodNumber>;
            vendor_webgl: z.ZodNullable<z.ZodString>;
            renderer_webgl: z.ZodNullable<z.ZodString>;
            screen_details: z.ZodNullable<z.ZodObject<{
                '@type': z.ZodLiteral<"ScreenDetails">;
                screens: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"ScreenDetailed">;
                    label: z.ZodString;
                    left: z.ZodNumber;
                    top: z.ZodNumber;
                    width: z.ZodNumber;
                    height: z.ZodNumber;
                    devicePixelRatio: z.ZodNumber;
                    orientation: z.ZodObject<{
                        '@type': z.ZodLiteral<"ScreenOrientation">;
                        angle: z.ZodNumber;
                        type: z.ZodString;
                    }, z.core.$strip>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            cool: z.ZodNullable<z.ZodObject<{
                '@type': z.ZodLiteral<"CoolReport">;
                eventHistory: z.ZodObject<{
                    '@type': z.ZodLiteral<"EventHistory">;
                    history_size: z.ZodNumber;
                    history_msgs_flushed: z.ZodNumber;
                    history: z.ZodArray<z.ZodObject<{
                        '@type': z.ZodLiteral<"HistoryEntry">;
                        index: z.ZodNumber;
                        status: z.ZodEnum<{
                            UP: "UP";
                            DOWN: "DOWN";
                        }>;
                        time: z.ZodString;
                        interval: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                objectOutage: z.ZodObject<{
                    '@type': z.ZodLiteral<"ObjectOutage">;
                    status: z.ZodEnum<{
                        UP: "UP";
                        DOWN: "DOWN";
                    }>;
                    time: z.ZodString;
                    aot: z.ZodNumber;
                    naf: z.ZodNumber;
                }, z.core.$strip>;
            }, z.core.$strip>>;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    agents: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        agent_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            detail: z.ZodJSONSchema;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>;
    next_token: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type GetDeviceResponse = z.infer<typeof GetDeviceResponseSchema>;
export declare const PatchDeviceBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchDeviceRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>;
export type PatchDeviceBody = z.infer<typeof PatchDeviceBodySchema>;
/** @deprecated Use PatchDeviceBodySchema. */
export declare const PatchDeviceRequestSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchDeviceRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>;
/** @deprecated Use PatchDeviceBody. */
export type PatchDeviceRequest = PatchDeviceBody;
export declare const PatchDeviceResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchDeviceResponse">;
    device: z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
            is_maintenance: z.ZodDefault<z.ZodBoolean>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
            is_maintenance: z.ZodDefault<z.ZodBoolean>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            user_agent: z.ZodNullable<z.ZodString>;
            device_memory: z.ZodNullable<z.ZodNumber>;
            hardware_concurrency: z.ZodNullable<z.ZodNumber>;
            vendor_webgl: z.ZodNullable<z.ZodString>;
            renderer_webgl: z.ZodNullable<z.ZodString>;
            screen_details: z.ZodNullable<z.ZodObject<{
                '@type': z.ZodLiteral<"ScreenDetails">;
                screens: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"ScreenDetailed">;
                    label: z.ZodString;
                    left: z.ZodNumber;
                    top: z.ZodNumber;
                    width: z.ZodNumber;
                    height: z.ZodNumber;
                    devicePixelRatio: z.ZodNumber;
                    orientation: z.ZodObject<{
                        '@type': z.ZodLiteral<"ScreenOrientation">;
                        angle: z.ZodNumber;
                        type: z.ZodString;
                    }, z.core.$strip>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            cool: z.ZodNullable<z.ZodObject<{
                '@type': z.ZodLiteral<"CoolReport">;
                eventHistory: z.ZodObject<{
                    '@type': z.ZodLiteral<"EventHistory">;
                    history_size: z.ZodNumber;
                    history_msgs_flushed: z.ZodNumber;
                    history: z.ZodArray<z.ZodObject<{
                        '@type': z.ZodLiteral<"HistoryEntry">;
                        index: z.ZodNumber;
                        status: z.ZodEnum<{
                            UP: "UP";
                            DOWN: "DOWN";
                        }>;
                        time: z.ZodString;
                        interval: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                objectOutage: z.ZodObject<{
                    '@type': z.ZodLiteral<"ObjectOutage">;
                    status: z.ZodEnum<{
                        UP: "UP";
                        DOWN: "DOWN";
                    }>;
                    time: z.ZodString;
                    aot: z.ZodNumber;
                    naf: z.ZodNumber;
                }, z.core.$strip>;
            }, z.core.$strip>>;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type PatchDeviceResponse = z.infer<typeof PatchDeviceResponseSchema>;
export declare const GetDeviceStateRequestSchema: z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceStateRequest">;
}, z.core.$strip>>;
export type GetDeviceStateRequest = z.infer<typeof GetDeviceStateRequestSchema>;
export declare const GetDeviceStateResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceStateResponse">;
    device_state: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
        is_maintenance: z.ZodDefault<z.ZodBoolean>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodDefault<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type GetDeviceStateResponse = z.infer<typeof GetDeviceStateResponseSchema>;
export declare const UpdateDeviceStateBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateDeviceStateRequest">;
    device_state: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
        is_maintenance: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type UpdateDeviceStateBody = z.infer<typeof UpdateDeviceStateBodySchema>;
/** @deprecated Use UpdateDeviceStateBodySchema. */
export declare const UpdateDeviceStateRequestSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateDeviceStateRequest">;
    device_state: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
        is_maintenance: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>;
}, z.core.$strip>;
/** @deprecated Use UpdateDeviceStateBody. */
export type UpdateDeviceStateRequest = UpdateDeviceStateBody;
export declare const UpdateDeviceStateResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateDeviceStateResponse">;
    device_state: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
        is_maintenance: z.ZodDefault<z.ZodBoolean>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodDefault<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type UpdateDeviceStateResponse = z.infer<typeof UpdateDeviceStateResponseSchema>;
export declare const PatchDeviceStateBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchDeviceStateRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>;
export type PatchDeviceStateBody = z.infer<typeof PatchDeviceStateBodySchema>;
/** @deprecated Use PatchDeviceStateBodySchema. */
export declare const PatchDeviceStateRequestSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchDeviceStateRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>;
/** @deprecated Use PatchDeviceStateBody. */
export type PatchDeviceStateRequest = PatchDeviceStateBody;
export declare const PatchDeviceStateResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchDeviceStateResponse">;
    device_state: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
        is_maintenance: z.ZodDefault<z.ZodBoolean>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodDefault<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type PatchDeviceStateResponse = z.infer<typeof PatchDeviceStateResponseSchema>;
export declare const GetDeviceStatusRequestSchema: z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceStatusRequest">;
}, z.core.$strip>>;
export type GetDeviceStatusRequest = z.infer<typeof GetDeviceStatusRequestSchema>;
export declare const GetDeviceStatusResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceStatusResponse">;
    device_status: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        user_agent: z.ZodNullable<z.ZodString>;
        device_memory: z.ZodNullable<z.ZodNumber>;
        hardware_concurrency: z.ZodNullable<z.ZodNumber>;
        vendor_webgl: z.ZodNullable<z.ZodString>;
        renderer_webgl: z.ZodNullable<z.ZodString>;
        screen_details: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"ScreenDetails">;
            screens: z.ZodArray<z.ZodObject<{
                '@type': z.ZodLiteral<"ScreenDetailed">;
                label: z.ZodString;
                left: z.ZodNumber;
                top: z.ZodNumber;
                width: z.ZodNumber;
                height: z.ZodNumber;
                devicePixelRatio: z.ZodNumber;
                orientation: z.ZodObject<{
                    '@type': z.ZodLiteral<"ScreenOrientation">;
                    angle: z.ZodNumber;
                    type: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        cool: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"CoolReport">;
            eventHistory: z.ZodObject<{
                '@type': z.ZodLiteral<"EventHistory">;
                history_size: z.ZodNumber;
                history_msgs_flushed: z.ZodNumber;
                history: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"HistoryEntry">;
                    index: z.ZodNumber;
                    status: z.ZodEnum<{
                        UP: "UP";
                        DOWN: "DOWN";
                    }>;
                    time: z.ZodString;
                    interval: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            objectOutage: z.ZodObject<{
                '@type': z.ZodLiteral<"ObjectOutage">;
                status: z.ZodEnum<{
                    UP: "UP";
                    DOWN: "DOWN";
                }>;
                time: z.ZodString;
                aot: z.ZodNumber;
                naf: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodDefault<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type GetDeviceStatusResponse = z.infer<typeof GetDeviceStatusResponseSchema>;
export declare const UpdateDeviceStatusBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateDeviceStatusRequest">;
    device_status: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        uri: z.ZodNullable<z.ZodString>;
        user_agent: z.ZodNullable<z.ZodString>;
        device_memory: z.ZodNullable<z.ZodNumber>;
        hardware_concurrency: z.ZodNullable<z.ZodNumber>;
        vendor_webgl: z.ZodNullable<z.ZodString>;
        renderer_webgl: z.ZodNullable<z.ZodString>;
        screen_details: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"ScreenDetails">;
            screens: z.ZodArray<z.ZodObject<{
                '@type': z.ZodLiteral<"ScreenDetailed">;
                label: z.ZodString;
                left: z.ZodNumber;
                top: z.ZodNumber;
                width: z.ZodNumber;
                height: z.ZodNumber;
                devicePixelRatio: z.ZodNumber;
                orientation: z.ZodObject<{
                    '@type': z.ZodLiteral<"ScreenOrientation">;
                    angle: z.ZodNumber;
                    type: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        cool: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"CoolReport">;
            eventHistory: z.ZodObject<{
                '@type': z.ZodLiteral<"EventHistory">;
                history_size: z.ZodNumber;
                history_msgs_flushed: z.ZodNumber;
                history: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"HistoryEntry">;
                    index: z.ZodNumber;
                    status: z.ZodEnum<{
                        UP: "UP";
                        DOWN: "DOWN";
                    }>;
                    time: z.ZodString;
                    interval: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            objectOutage: z.ZodObject<{
                '@type': z.ZodLiteral<"ObjectOutage">;
                status: z.ZodEnum<{
                    UP: "UP";
                    DOWN: "DOWN";
                }>;
                time: z.ZodString;
                aot: z.ZodNumber;
                naf: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type UpdateDeviceStatusBody = z.infer<typeof UpdateDeviceStatusBodySchema>;
/** @deprecated Use UpdateDeviceStatusBodySchema. */
export declare const UpdateDeviceStatusRequestSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateDeviceStatusRequest">;
    device_status: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        uri: z.ZodNullable<z.ZodString>;
        user_agent: z.ZodNullable<z.ZodString>;
        device_memory: z.ZodNullable<z.ZodNumber>;
        hardware_concurrency: z.ZodNullable<z.ZodNumber>;
        vendor_webgl: z.ZodNullable<z.ZodString>;
        renderer_webgl: z.ZodNullable<z.ZodString>;
        screen_details: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"ScreenDetails">;
            screens: z.ZodArray<z.ZodObject<{
                '@type': z.ZodLiteral<"ScreenDetailed">;
                label: z.ZodString;
                left: z.ZodNumber;
                top: z.ZodNumber;
                width: z.ZodNumber;
                height: z.ZodNumber;
                devicePixelRatio: z.ZodNumber;
                orientation: z.ZodObject<{
                    '@type': z.ZodLiteral<"ScreenOrientation">;
                    angle: z.ZodNumber;
                    type: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        cool: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"CoolReport">;
            eventHistory: z.ZodObject<{
                '@type': z.ZodLiteral<"EventHistory">;
                history_size: z.ZodNumber;
                history_msgs_flushed: z.ZodNumber;
                history: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"HistoryEntry">;
                    index: z.ZodNumber;
                    status: z.ZodEnum<{
                        UP: "UP";
                        DOWN: "DOWN";
                    }>;
                    time: z.ZodString;
                    interval: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            objectOutage: z.ZodObject<{
                '@type': z.ZodLiteral<"ObjectOutage">;
                status: z.ZodEnum<{
                    UP: "UP";
                    DOWN: "DOWN";
                }>;
                time: z.ZodString;
                aot: z.ZodNumber;
                naf: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
/** @deprecated Use UpdateDeviceStatusBody. */
export type UpdateDeviceStatusRequest = UpdateDeviceStatusBody;
export declare const UpdateDeviceStatusResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateDeviceStatusResponse">;
    device_status: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        user_agent: z.ZodNullable<z.ZodString>;
        device_memory: z.ZodNullable<z.ZodNumber>;
        hardware_concurrency: z.ZodNullable<z.ZodNumber>;
        vendor_webgl: z.ZodNullable<z.ZodString>;
        renderer_webgl: z.ZodNullable<z.ZodString>;
        screen_details: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"ScreenDetails">;
            screens: z.ZodArray<z.ZodObject<{
                '@type': z.ZodLiteral<"ScreenDetailed">;
                label: z.ZodString;
                left: z.ZodNumber;
                top: z.ZodNumber;
                width: z.ZodNumber;
                height: z.ZodNumber;
                devicePixelRatio: z.ZodNumber;
                orientation: z.ZodObject<{
                    '@type': z.ZodLiteral<"ScreenOrientation">;
                    angle: z.ZodNumber;
                    type: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        cool: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"CoolReport">;
            eventHistory: z.ZodObject<{
                '@type': z.ZodLiteral<"EventHistory">;
                history_size: z.ZodNumber;
                history_msgs_flushed: z.ZodNumber;
                history: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"HistoryEntry">;
                    index: z.ZodNumber;
                    status: z.ZodEnum<{
                        UP: "UP";
                        DOWN: "DOWN";
                    }>;
                    time: z.ZodString;
                    interval: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            objectOutage: z.ZodObject<{
                '@type': z.ZodLiteral<"ObjectOutage">;
                status: z.ZodEnum<{
                    UP: "UP";
                    DOWN: "DOWN";
                }>;
                time: z.ZodString;
                aot: z.ZodNumber;
                naf: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodDefault<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type UpdateDeviceStatusResponse = z.infer<typeof UpdateDeviceStatusResponseSchema>;
export declare const PatchDeviceStatusBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchDeviceStatusRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>;
export type PatchDeviceStatusBody = z.infer<typeof PatchDeviceStatusBodySchema>;
/** @deprecated Use PatchDeviceStatusBodySchema. */
export declare const PatchDeviceStatusRequestSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchDeviceStatusRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>;
/** @deprecated Use PatchDeviceStatusBody. */
export type PatchDeviceStatusRequest = PatchDeviceStatusBody;
export declare const PatchDeviceStatusResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchDeviceStatusResponse">;
    device_status: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        user_agent: z.ZodNullable<z.ZodString>;
        device_memory: z.ZodNullable<z.ZodNumber>;
        hardware_concurrency: z.ZodNullable<z.ZodNumber>;
        vendor_webgl: z.ZodNullable<z.ZodString>;
        renderer_webgl: z.ZodNullable<z.ZodString>;
        screen_details: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"ScreenDetails">;
            screens: z.ZodArray<z.ZodObject<{
                '@type': z.ZodLiteral<"ScreenDetailed">;
                label: z.ZodString;
                left: z.ZodNumber;
                top: z.ZodNumber;
                width: z.ZodNumber;
                height: z.ZodNumber;
                devicePixelRatio: z.ZodNumber;
                orientation: z.ZodObject<{
                    '@type': z.ZodLiteral<"ScreenOrientation">;
                    angle: z.ZodNumber;
                    type: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        cool: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"CoolReport">;
            eventHistory: z.ZodObject<{
                '@type': z.ZodLiteral<"EventHistory">;
                history_size: z.ZodNumber;
                history_msgs_flushed: z.ZodNumber;
                history: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"HistoryEntry">;
                    index: z.ZodNumber;
                    status: z.ZodEnum<{
                        UP: "UP";
                        DOWN: "DOWN";
                    }>;
                    time: z.ZodString;
                    interval: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            objectOutage: z.ZodObject<{
                '@type': z.ZodLiteral<"ObjectOutage">;
                status: z.ZodEnum<{
                    UP: "UP";
                    DOWN: "DOWN";
                }>;
                time: z.ZodString;
                aot: z.ZodNumber;
                naf: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodDefault<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type PatchDeviceStatusResponse = z.infer<typeof PatchDeviceStatusResponseSchema>;
export declare const CreateDeviceBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"CreateDeviceRequest">;
    device_data: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type CreateDeviceBody = z.infer<typeof CreateDeviceBodySchema>;
/** @deprecated Use CreateDeviceBodySchema. */
export declare const CreateDeviceRequestSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"CreateDeviceRequest">;
    device_data: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
/** @deprecated Use CreateDeviceBody. */
export type CreateDeviceRequest = CreateDeviceBody;
export declare const CreateDeviceResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"CreateDeviceResponse">;
    device_registration: z.ZodObject<{
        '@type': z.ZodLiteral<"DeviceRegistration">;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
    }, z.core.$strip>;
}, z.core.$strip>;
export type CreateDeviceResponse = z.infer<typeof CreateDeviceResponseSchema>;
export declare const CreateDeviceAgentBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"CreateDeviceAgentRequest">;
    agent_data: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type CreateDeviceAgentBody = z.infer<typeof CreateDeviceAgentBodySchema>;
/** @deprecated Use CreateDeviceAgentBodySchema. */
export declare const CreateDeviceAgentRequestSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"CreateDeviceAgentRequest">;
    agent_data: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
/** @deprecated Use CreateDeviceAgentBody. */
export type CreateDeviceAgentRequest = CreateDeviceAgentBody;
export declare const CreateDeviceAgentResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"CreateDeviceAgentResponse">;
    agent_registration: z.ZodObject<{
        '@type': z.ZodLiteral<"AgentRegistration">;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        agent_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
    }, z.core.$strip>;
}, z.core.$strip>;
export type CreateDeviceAgentResponse = z.infer<typeof CreateDeviceAgentResponseSchema>;
export declare const ListAgentsRequestSchema: z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"ListAgentsRequest">;
}, z.core.$strip>>;
export type ListAgentsRequest = z.infer<typeof ListAgentsRequestSchema>;
export declare const ListAgentsResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"ListAgentsResponse">;
    agents: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        agent_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            detail: z.ZodJSONSchema;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    next_token: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type ListAgentsResponse = z.infer<typeof ListAgentsResponseSchema>;
export declare const GetAgentSuggestionsRequestSchema: z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentSuggestionsRequest">;
}, z.core.$strip>>;
export type GetAgentSuggestionsRequest = z.infer<typeof GetAgentSuggestionsRequestSchema>;
export declare const GetAgentSuggestionsResponseSchema: z.ZodObject<{
    '@type': z.ZodOptional<z.ZodLiteral<"GetAgentSuggestionsResponse">>;
    c: z.ZodString;
    s: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type GetAgentSuggestionsResponse = z.infer<typeof GetAgentSuggestionsResponseSchema>;
export declare const GetAgentAvailabilityRequestSchema: z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentAvailabilityRequest">;
}, z.core.$strip>>;
export type GetAgentAvailabilityRequest = z.infer<typeof GetAgentAvailabilityRequestSchema>;
export declare const GetAgentAvailabilityResponseSchema: z.ZodObject<{
    '@type': z.ZodOptional<z.ZodLiteral<"GetAgentAvailabilityResponse">>;
    is_available: z.ZodBoolean;
}, z.core.$strip>;
export type GetAgentAvailabilityResponse = z.infer<typeof GetAgentAvailabilityResponseSchema>;
export declare const UpdateAgentBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateAgentRequest">;
    agent_data: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type UpdateAgentBody = z.infer<typeof UpdateAgentBodySchema>;
/** @deprecated Use UpdateAgentBodySchema. */
export declare const UpdateAgentRequestSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateAgentRequest">;
    agent_data: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
/** @deprecated Use UpdateAgentBody. */
export type UpdateAgentRequest = UpdateAgentBody;
export declare const UpdateAgentResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateAgentResponse">;
    agent: z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        agent_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            detail: z.ZodJSONSchema;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type UpdateAgentResponse = z.infer<typeof UpdateAgentResponseSchema>;
export declare const PatchAgentBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchAgentRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>;
export type PatchAgentBody = z.infer<typeof PatchAgentBodySchema>;
/** @deprecated Use PatchAgentBodySchema. */
export declare const PatchAgentRequestSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchAgentRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>;
/** @deprecated Use PatchAgentBody. */
export type PatchAgentRequest = PatchAgentBody;
export declare const PatchAgentResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchAgentResponse">;
    agent: z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        agent_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            detail: z.ZodJSONSchema;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type PatchAgentResponse = z.infer<typeof PatchAgentResponseSchema>;
export declare const GetAgentRequestSchema: z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentRequest">;
}, z.core.$strip>>;
export type GetAgentRequest = z.infer<typeof GetAgentRequestSchema>;
export declare const GetAgentResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentResponse">;
    agent: z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        agent_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            detail: z.ZodJSONSchema;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type GetAgentResponse = z.infer<typeof GetAgentResponseSchema>;
export declare const UpdateAgentStateBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateAgentStateRequest">;
    agent_state: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        detail: z.ZodJSONSchema;
    }, z.core.$strip>;
}, z.core.$strip>;
export type UpdateAgentStateBody = z.infer<typeof UpdateAgentStateBodySchema>;
/** @deprecated Use UpdateAgentStateBodySchema. */
export declare const UpdateAgentStateRequestSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateAgentStateRequest">;
    agent_state: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        detail: z.ZodJSONSchema;
    }, z.core.$strip>;
}, z.core.$strip>;
/** @deprecated Use UpdateAgentStateBody. */
export type UpdateAgentStateRequest = UpdateAgentStateBody;
export declare const UpdateAgentStateResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateAgentStateResponse">;
    agent_state: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        detail: z.ZodJSONSchema;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodLiteral<"AgentState">;
    }, z.core.$strip>;
}, z.core.$strip>;
export type UpdateAgentStateResponse = z.infer<typeof UpdateAgentStateResponseSchema>;
export declare const PatchAgentStateBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchAgentStateRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>;
export type PatchAgentStateBody = z.infer<typeof PatchAgentStateBodySchema>;
/** @deprecated Use PatchAgentStateBodySchema. */
export declare const PatchAgentStateRequestSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchAgentStateRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>;
/** @deprecated Use PatchAgentStateBody. */
export type PatchAgentStateRequest = PatchAgentStateBody;
export declare const PatchAgentStateResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchAgentStateResponse">;
    agent_state: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        detail: z.ZodJSONSchema;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodLiteral<"AgentState">;
    }, z.core.$strip>;
}, z.core.$strip>;
export type PatchAgentStateResponse = z.infer<typeof PatchAgentStateResponseSchema>;
export declare const GetAgentStateRequestSchema: z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentStateRequest">;
}, z.core.$strip>>;
export type GetAgentStateRequest = z.infer<typeof GetAgentStateRequestSchema>;
export declare const GetAgentStateResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentStateResponse">;
    agent_state: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        detail: z.ZodJSONSchema;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodLiteral<"AgentState">;
    }, z.core.$strip>;
}, z.core.$strip>;
export type GetAgentStateResponse = z.infer<typeof GetAgentStateResponseSchema>;
export declare const GetAgentStatusRequestSchema: z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentStatusRequest">;
}, z.core.$strip>>;
export type GetAgentStatusRequest = z.infer<typeof GetAgentStatusRequestSchema>;
export declare const GetAgentStatusResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentStatusResponse">;
    agent_status: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        detail: z.ZodJSONSchema;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodLiteral<"AgentStatus">;
    }, z.core.$strip>;
}, z.core.$strip>;
export type GetAgentStatusResponse = z.infer<typeof GetAgentStatusResponseSchema>;
export declare const UpdateAgentStatusBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateAgentStatusRequest">;
    agent_status: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        uri: z.ZodNullable<z.ZodString>;
        detail: z.ZodJSONSchema;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type UpdateAgentStatusBody = z.infer<typeof UpdateAgentStatusBodySchema>;
/** @deprecated Use UpdateAgentStatusBodySchema. */
export declare const UpdateAgentStatusRequestSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateAgentStatusRequest">;
    agent_status: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        uri: z.ZodNullable<z.ZodString>;
        detail: z.ZodJSONSchema;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
/** @deprecated Use UpdateAgentStatusBody. */
export type UpdateAgentStatusRequest = UpdateAgentStatusBody;
export declare const UpdateAgentStatusResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateAgentStatusResponse">;
    agent_status: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        detail: z.ZodJSONSchema;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodLiteral<"AgentStatus">;
    }, z.core.$strip>;
}, z.core.$strip>;
export type UpdateAgentStatusResponse = z.infer<typeof UpdateAgentStatusResponseSchema>;
export declare const PatchAgentStatusBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchAgentStatusRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>;
export type PatchAgentStatusBody = z.infer<typeof PatchAgentStatusBodySchema>;
/** @deprecated Use PatchAgentStatusBodySchema. */
export declare const PatchAgentStatusRequestSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchAgentStatusRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>;
/** @deprecated Use PatchAgentStatusBody. */
export type PatchAgentStatusRequest = PatchAgentStatusBody;
export declare const PatchAgentStatusResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PatchAgentStatusResponse">;
    agent_status: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        detail: z.ZodJSONSchema;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodLiteral<"AgentStatus">;
    }, z.core.$strip>;
}, z.core.$strip>;
export type PatchAgentStatusResponse = z.infer<typeof PatchAgentStatusResponseSchema>;
export declare const RmmRequestSchema: z.ZodUnion<readonly [z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"ListDevicesRequest">;
}, z.core.$strip>>, z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceSuggestionsRequest">;
}, z.core.$strip>>, z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceAvailabilityRequest">;
}, z.core.$strip>>, z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceRequest">;
}, z.core.$strip>>, z.ZodObject<{
    '@type': z.ZodLiteral<"PatchDeviceRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>, z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceStateRequest">;
}, z.core.$strip>>, z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateDeviceStateRequest">;
    device_state: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
        is_maintenance: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"PatchDeviceStateRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>, z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceStatusRequest">;
}, z.core.$strip>>, z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateDeviceStatusRequest">;
    device_status: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        uri: z.ZodNullable<z.ZodString>;
        user_agent: z.ZodNullable<z.ZodString>;
        device_memory: z.ZodNullable<z.ZodNumber>;
        hardware_concurrency: z.ZodNullable<z.ZodNumber>;
        vendor_webgl: z.ZodNullable<z.ZodString>;
        renderer_webgl: z.ZodNullable<z.ZodString>;
        screen_details: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"ScreenDetails">;
            screens: z.ZodArray<z.ZodObject<{
                '@type': z.ZodLiteral<"ScreenDetailed">;
                label: z.ZodString;
                left: z.ZodNumber;
                top: z.ZodNumber;
                width: z.ZodNumber;
                height: z.ZodNumber;
                devicePixelRatio: z.ZodNumber;
                orientation: z.ZodObject<{
                    '@type': z.ZodLiteral<"ScreenOrientation">;
                    angle: z.ZodNumber;
                    type: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        cool: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"CoolReport">;
            eventHistory: z.ZodObject<{
                '@type': z.ZodLiteral<"EventHistory">;
                history_size: z.ZodNumber;
                history_msgs_flushed: z.ZodNumber;
                history: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"HistoryEntry">;
                    index: z.ZodNumber;
                    status: z.ZodEnum<{
                        UP: "UP";
                        DOWN: "DOWN";
                    }>;
                    time: z.ZodString;
                    interval: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            objectOutage: z.ZodObject<{
                '@type': z.ZodLiteral<"ObjectOutage">;
                status: z.ZodEnum<{
                    UP: "UP";
                    DOWN: "DOWN";
                }>;
                time: z.ZodString;
                aot: z.ZodNumber;
                naf: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"PatchDeviceStatusRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"CreateDeviceRequest">;
    device_data: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"CreateDeviceAgentRequest">;
    agent_data: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"ListAgentsRequest">;
}, z.core.$strip>>, z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentSuggestionsRequest">;
}, z.core.$strip>>, z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentAvailabilityRequest">;
}, z.core.$strip>>, z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateAgentRequest">;
    agent_data: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"PatchAgentRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>, z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentRequest">;
}, z.core.$strip>>, z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateAgentStateRequest">;
    agent_state: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        detail: z.ZodJSONSchema;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"PatchAgentStateRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>, z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentStateRequest">;
}, z.core.$strip>>, z.ZodOptional<z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentStatusRequest">;
}, z.core.$strip>>, z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateAgentStatusRequest">;
    agent_status: z.ZodObject<{
        '@type': z.ZodDefault<z.ZodString>;
        uri: z.ZodNullable<z.ZodString>;
        detail: z.ZodJSONSchema;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"PatchAgentStatusRequest">;
    patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"add">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"remove">;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"replace">;
        value: z.ZodAny;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"move">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"copy">;
        from: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        path: z.ZodString;
        op: z.ZodLiteral<"test">;
        value: z.ZodAny;
        not: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>], "op">>;
}, z.core.$strip>]>;
export type RmmRequest = z.infer<typeof RmmRequestSchema>;
export declare const RmmResponseSchema: z.ZodUnion<readonly [z.ZodObject<{
    '@type': z.ZodLiteral<"ListDevicesResponse">;
    devices: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
            is_maintenance: z.ZodDefault<z.ZodBoolean>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
            is_maintenance: z.ZodDefault<z.ZodBoolean>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            user_agent: z.ZodNullable<z.ZodString>;
            device_memory: z.ZodNullable<z.ZodNumber>;
            hardware_concurrency: z.ZodNullable<z.ZodNumber>;
            vendor_webgl: z.ZodNullable<z.ZodString>;
            renderer_webgl: z.ZodNullable<z.ZodString>;
            screen_details: z.ZodNullable<z.ZodObject<{
                '@type': z.ZodLiteral<"ScreenDetails">;
                screens: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"ScreenDetailed">;
                    label: z.ZodString;
                    left: z.ZodNumber;
                    top: z.ZodNumber;
                    width: z.ZodNumber;
                    height: z.ZodNumber;
                    devicePixelRatio: z.ZodNumber;
                    orientation: z.ZodObject<{
                        '@type': z.ZodLiteral<"ScreenOrientation">;
                        angle: z.ZodNumber;
                        type: z.ZodString;
                    }, z.core.$strip>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            cool: z.ZodNullable<z.ZodObject<{
                '@type': z.ZodLiteral<"CoolReport">;
                eventHistory: z.ZodObject<{
                    '@type': z.ZodLiteral<"EventHistory">;
                    history_size: z.ZodNumber;
                    history_msgs_flushed: z.ZodNumber;
                    history: z.ZodArray<z.ZodObject<{
                        '@type': z.ZodLiteral<"HistoryEntry">;
                        index: z.ZodNumber;
                        status: z.ZodEnum<{
                            UP: "UP";
                            DOWN: "DOWN";
                        }>;
                        time: z.ZodString;
                        interval: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                objectOutage: z.ZodObject<{
                    '@type': z.ZodLiteral<"ObjectOutage">;
                    status: z.ZodEnum<{
                        UP: "UP";
                        DOWN: "DOWN";
                    }>;
                    time: z.ZodString;
                    aot: z.ZodNumber;
                    naf: z.ZodNumber;
                }, z.core.$strip>;
            }, z.core.$strip>>;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    agents: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        agent_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            detail: z.ZodJSONSchema;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>;
    next_token: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodOptional<z.ZodLiteral<"GetDeviceSuggestionsResponse">>;
    c: z.ZodString;
    s: z.ZodArray<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceAvailabilityResponse">;
    is_available: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceResponse">;
    device: z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
            is_maintenance: z.ZodDefault<z.ZodBoolean>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
            is_maintenance: z.ZodDefault<z.ZodBoolean>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            user_agent: z.ZodNullable<z.ZodString>;
            device_memory: z.ZodNullable<z.ZodNumber>;
            hardware_concurrency: z.ZodNullable<z.ZodNumber>;
            vendor_webgl: z.ZodNullable<z.ZodString>;
            renderer_webgl: z.ZodNullable<z.ZodString>;
            screen_details: z.ZodNullable<z.ZodObject<{
                '@type': z.ZodLiteral<"ScreenDetails">;
                screens: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"ScreenDetailed">;
                    label: z.ZodString;
                    left: z.ZodNumber;
                    top: z.ZodNumber;
                    width: z.ZodNumber;
                    height: z.ZodNumber;
                    devicePixelRatio: z.ZodNumber;
                    orientation: z.ZodObject<{
                        '@type': z.ZodLiteral<"ScreenOrientation">;
                        angle: z.ZodNumber;
                        type: z.ZodString;
                    }, z.core.$strip>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            cool: z.ZodNullable<z.ZodObject<{
                '@type': z.ZodLiteral<"CoolReport">;
                eventHistory: z.ZodObject<{
                    '@type': z.ZodLiteral<"EventHistory">;
                    history_size: z.ZodNumber;
                    history_msgs_flushed: z.ZodNumber;
                    history: z.ZodArray<z.ZodObject<{
                        '@type': z.ZodLiteral<"HistoryEntry">;
                        index: z.ZodNumber;
                        status: z.ZodEnum<{
                            UP: "UP";
                            DOWN: "DOWN";
                        }>;
                        time: z.ZodString;
                        interval: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                objectOutage: z.ZodObject<{
                    '@type': z.ZodLiteral<"ObjectOutage">;
                    status: z.ZodEnum<{
                        UP: "UP";
                        DOWN: "DOWN";
                    }>;
                    time: z.ZodString;
                    aot: z.ZodNumber;
                    naf: z.ZodNumber;
                }, z.core.$strip>;
            }, z.core.$strip>>;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    agents: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        agent_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            detail: z.ZodJSONSchema;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>;
    next_token: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"PatchDeviceResponse">;
    device: z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
            is_maintenance: z.ZodDefault<z.ZodBoolean>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
            is_maintenance: z.ZodDefault<z.ZodBoolean>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            user_agent: z.ZodNullable<z.ZodString>;
            device_memory: z.ZodNullable<z.ZodNumber>;
            hardware_concurrency: z.ZodNullable<z.ZodNumber>;
            vendor_webgl: z.ZodNullable<z.ZodString>;
            renderer_webgl: z.ZodNullable<z.ZodString>;
            screen_details: z.ZodNullable<z.ZodObject<{
                '@type': z.ZodLiteral<"ScreenDetails">;
                screens: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"ScreenDetailed">;
                    label: z.ZodString;
                    left: z.ZodNumber;
                    top: z.ZodNumber;
                    width: z.ZodNumber;
                    height: z.ZodNumber;
                    devicePixelRatio: z.ZodNumber;
                    orientation: z.ZodObject<{
                        '@type': z.ZodLiteral<"ScreenOrientation">;
                        angle: z.ZodNumber;
                        type: z.ZodString;
                    }, z.core.$strip>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            cool: z.ZodNullable<z.ZodObject<{
                '@type': z.ZodLiteral<"CoolReport">;
                eventHistory: z.ZodObject<{
                    '@type': z.ZodLiteral<"EventHistory">;
                    history_size: z.ZodNumber;
                    history_msgs_flushed: z.ZodNumber;
                    history: z.ZodArray<z.ZodObject<{
                        '@type': z.ZodLiteral<"HistoryEntry">;
                        index: z.ZodNumber;
                        status: z.ZodEnum<{
                            UP: "UP";
                            DOWN: "DOWN";
                        }>;
                        time: z.ZodString;
                        interval: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                objectOutage: z.ZodObject<{
                    '@type': z.ZodLiteral<"ObjectOutage">;
                    status: z.ZodEnum<{
                        UP: "UP";
                        DOWN: "DOWN";
                    }>;
                    time: z.ZodString;
                    aot: z.ZodNumber;
                    naf: z.ZodNumber;
                }, z.core.$strip>;
            }, z.core.$strip>>;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceStateResponse">;
    device_state: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
        is_maintenance: z.ZodDefault<z.ZodBoolean>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodDefault<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateDeviceStateResponse">;
    device_state: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
        is_maintenance: z.ZodDefault<z.ZodBoolean>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodDefault<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"PatchDeviceStateResponse">;
    device_state: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        agent_ids: z.ZodNullable<z.ZodArray<z.ZodString>>;
        is_maintenance: z.ZodDefault<z.ZodBoolean>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodDefault<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetDeviceStatusResponse">;
    device_status: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        user_agent: z.ZodNullable<z.ZodString>;
        device_memory: z.ZodNullable<z.ZodNumber>;
        hardware_concurrency: z.ZodNullable<z.ZodNumber>;
        vendor_webgl: z.ZodNullable<z.ZodString>;
        renderer_webgl: z.ZodNullable<z.ZodString>;
        screen_details: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"ScreenDetails">;
            screens: z.ZodArray<z.ZodObject<{
                '@type': z.ZodLiteral<"ScreenDetailed">;
                label: z.ZodString;
                left: z.ZodNumber;
                top: z.ZodNumber;
                width: z.ZodNumber;
                height: z.ZodNumber;
                devicePixelRatio: z.ZodNumber;
                orientation: z.ZodObject<{
                    '@type': z.ZodLiteral<"ScreenOrientation">;
                    angle: z.ZodNumber;
                    type: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        cool: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"CoolReport">;
            eventHistory: z.ZodObject<{
                '@type': z.ZodLiteral<"EventHistory">;
                history_size: z.ZodNumber;
                history_msgs_flushed: z.ZodNumber;
                history: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"HistoryEntry">;
                    index: z.ZodNumber;
                    status: z.ZodEnum<{
                        UP: "UP";
                        DOWN: "DOWN";
                    }>;
                    time: z.ZodString;
                    interval: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            objectOutage: z.ZodObject<{
                '@type': z.ZodLiteral<"ObjectOutage">;
                status: z.ZodEnum<{
                    UP: "UP";
                    DOWN: "DOWN";
                }>;
                time: z.ZodString;
                aot: z.ZodNumber;
                naf: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodDefault<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateDeviceStatusResponse">;
    device_status: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        user_agent: z.ZodNullable<z.ZodString>;
        device_memory: z.ZodNullable<z.ZodNumber>;
        hardware_concurrency: z.ZodNullable<z.ZodNumber>;
        vendor_webgl: z.ZodNullable<z.ZodString>;
        renderer_webgl: z.ZodNullable<z.ZodString>;
        screen_details: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"ScreenDetails">;
            screens: z.ZodArray<z.ZodObject<{
                '@type': z.ZodLiteral<"ScreenDetailed">;
                label: z.ZodString;
                left: z.ZodNumber;
                top: z.ZodNumber;
                width: z.ZodNumber;
                height: z.ZodNumber;
                devicePixelRatio: z.ZodNumber;
                orientation: z.ZodObject<{
                    '@type': z.ZodLiteral<"ScreenOrientation">;
                    angle: z.ZodNumber;
                    type: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        cool: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"CoolReport">;
            eventHistory: z.ZodObject<{
                '@type': z.ZodLiteral<"EventHistory">;
                history_size: z.ZodNumber;
                history_msgs_flushed: z.ZodNumber;
                history: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"HistoryEntry">;
                    index: z.ZodNumber;
                    status: z.ZodEnum<{
                        UP: "UP";
                        DOWN: "DOWN";
                    }>;
                    time: z.ZodString;
                    interval: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            objectOutage: z.ZodObject<{
                '@type': z.ZodLiteral<"ObjectOutage">;
                status: z.ZodEnum<{
                    UP: "UP";
                    DOWN: "DOWN";
                }>;
                time: z.ZodString;
                aot: z.ZodNumber;
                naf: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodDefault<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"PatchDeviceStatusResponse">;
    device_status: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        user_agent: z.ZodNullable<z.ZodString>;
        device_memory: z.ZodNullable<z.ZodNumber>;
        hardware_concurrency: z.ZodNullable<z.ZodNumber>;
        vendor_webgl: z.ZodNullable<z.ZodString>;
        renderer_webgl: z.ZodNullable<z.ZodString>;
        screen_details: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"ScreenDetails">;
            screens: z.ZodArray<z.ZodObject<{
                '@type': z.ZodLiteral<"ScreenDetailed">;
                label: z.ZodString;
                left: z.ZodNumber;
                top: z.ZodNumber;
                width: z.ZodNumber;
                height: z.ZodNumber;
                devicePixelRatio: z.ZodNumber;
                orientation: z.ZodObject<{
                    '@type': z.ZodLiteral<"ScreenOrientation">;
                    angle: z.ZodNumber;
                    type: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        cool: z.ZodNullable<z.ZodObject<{
            '@type': z.ZodLiteral<"CoolReport">;
            eventHistory: z.ZodObject<{
                '@type': z.ZodLiteral<"EventHistory">;
                history_size: z.ZodNumber;
                history_msgs_flushed: z.ZodNumber;
                history: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"HistoryEntry">;
                    index: z.ZodNumber;
                    status: z.ZodEnum<{
                        UP: "UP";
                        DOWN: "DOWN";
                    }>;
                    time: z.ZodString;
                    interval: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            objectOutage: z.ZodObject<{
                '@type': z.ZodLiteral<"ObjectOutage">;
                status: z.ZodEnum<{
                    UP: "UP";
                    DOWN: "DOWN";
                }>;
                time: z.ZodString;
                aot: z.ZodNumber;
                naf: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodDefault<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"CreateDeviceResponse">;
    device_registration: z.ZodObject<{
        '@type': z.ZodLiteral<"DeviceRegistration">;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"CreateDeviceAgentResponse">;
    agent_registration: z.ZodObject<{
        '@type': z.ZodLiteral<"AgentRegistration">;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        agent_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"ListAgentsResponse">;
    agents: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        agent_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            detail: z.ZodJSONSchema;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    next_token: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodOptional<z.ZodLiteral<"GetAgentSuggestionsResponse">>;
    c: z.ZodString;
    s: z.ZodArray<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodOptional<z.ZodLiteral<"GetAgentAvailabilityResponse">>;
    is_available: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateAgentResponse">;
    agent: z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        agent_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            detail: z.ZodJSONSchema;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"PatchAgentResponse">;
    agent: z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        agent_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            detail: z.ZodJSONSchema;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentResponse">;
    agent: z.ZodObject<{
        name: z.ZodString;
        user_tags: z.ZodArray<z.ZodString>;
        system_tags: z.ZodArray<z.ZodString>;
        tenant_id: z.ZodString;
        device_id: z.ZodUUID;
        agent_id: z.ZodUUID;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        is_in_desired_state: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodArray<z.ZodString>;
        '@type': z.ZodDefault<z.ZodString>;
        desired_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_state: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            pull_interval: z.ZodNullable<z.ZodNumber>;
            push_interval: z.ZodNullable<z.ZodNumber>;
            min_backoff_interval: z.ZodNullable<z.ZodNumber>;
            max_backoff_interval: z.ZodNullable<z.ZodNumber>;
            detail: z.ZodJSONSchema;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        runtime_status: z.ZodNullable<z.ZodObject<{
            uri: z.ZodNullable<z.ZodString>;
            detail: z.ZodJSONSchema;
            has_error: z.ZodDefault<z.ZodBoolean>;
            error_stack: z.ZodNullable<z.ZodString>;
            create_timestamp: z.ZodISODateTime;
            modify_timestamp: z.ZodISODateTime;
            is_deleted: z.ZodDefault<z.ZodBoolean>;
            '@type': z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateAgentStateResponse">;
    agent_state: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        detail: z.ZodJSONSchema;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodLiteral<"AgentState">;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"PatchAgentStateResponse">;
    agent_state: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        detail: z.ZodJSONSchema;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodLiteral<"AgentState">;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentStateResponse">;
    agent_state: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        pull_interval: z.ZodNullable<z.ZodNumber>;
        push_interval: z.ZodNullable<z.ZodNumber>;
        min_backoff_interval: z.ZodNullable<z.ZodNumber>;
        max_backoff_interval: z.ZodNullable<z.ZodNumber>;
        detail: z.ZodJSONSchema;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodLiteral<"AgentState">;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetAgentStatusResponse">;
    agent_status: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        detail: z.ZodJSONSchema;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodLiteral<"AgentStatus">;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"UpdateAgentStatusResponse">;
    agent_status: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        detail: z.ZodJSONSchema;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodLiteral<"AgentStatus">;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"PatchAgentStatusResponse">;
    agent_status: z.ZodObject<{
        uri: z.ZodNullable<z.ZodString>;
        detail: z.ZodJSONSchema;
        has_error: z.ZodDefault<z.ZodBoolean>;
        error_stack: z.ZodNullable<z.ZodString>;
        create_timestamp: z.ZodISODateTime;
        modify_timestamp: z.ZodISODateTime;
        is_deleted: z.ZodDefault<z.ZodBoolean>;
        '@type': z.ZodLiteral<"AgentStatus">;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"ErrorResponse">;
    code: z.ZodString;
    message: z.ZodString;
    detail: z.ZodString;
    timestamp: z.ZodISODateTime;
}, z.core.$strip>]>;
export type RmmResponse = z.infer<typeof RmmResponseSchema>;
export declare const AgentIdParamsSchema: z.ZodObject<{
    agentId: z.ZodString;
}, z.core.$strip>;
export type AgentIdParams = z.infer<typeof AgentIdParamsSchema>;
export declare const DeviceIdParamsSchema: z.ZodObject<{
    deviceId: z.ZodString;
}, z.core.$strip>;
export type DeviceIdParams = z.infer<typeof DeviceIdParamsSchema>;
export declare const ListAgentsQuerySchema: z.ZodObject<{
    max_results: z.ZodOptional<z.ZodString>;
    next_token: z.ZodOptional<z.ZodString>;
    sort_by: z.ZodOptional<z.ZodString>;
    sort_dir: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodArray<z.ZodString>>;
    q: z.ZodOptional<z.ZodString>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
    uri: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodString>;
    projection: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type ListAgentsQuery = z.infer<typeof ListAgentsQuerySchema>;
export declare const GetAgentQuerySchema: z.ZodObject<{
    projection: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type GetAgentQuery = z.infer<typeof GetAgentQuerySchema>;
export declare const GetAgentSuggestionsQuerySchema: z.ZodObject<{
    q: z.ZodString;
    uri: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type GetAgentSuggestionsQuery = z.infer<typeof GetAgentSuggestionsQuerySchema>;
export declare const GetAgentAvailabilityQuerySchema: z.ZodObject<{
    name: z.ZodString;
    uri: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type GetAgentAvailabilityQuery = z.infer<typeof GetAgentAvailabilityQuerySchema>;
export declare const ListDevicesQuerySchema: z.ZodObject<{
    max_results: z.ZodOptional<z.ZodString>;
    next_token: z.ZodOptional<z.ZodString>;
    sort_by: z.ZodOptional<z.ZodString>;
    sort_dir: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodArray<z.ZodString>>;
    deviceId: z.ZodOptional<z.ZodArray<z.ZodString>>;
    q: z.ZodOptional<z.ZodString>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
    status: z.ZodOptional<z.ZodString>;
    projection: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type ListDevicesQuery = z.infer<typeof ListDevicesQuerySchema>;
export declare const GetDeviceQuerySchema: z.ZodObject<{
    projection: z.ZodOptional<z.ZodArray<z.ZodString>>;
    max_results: z.ZodOptional<z.ZodString>;
    next_token: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type GetDeviceQuery = z.infer<typeof GetDeviceQuerySchema>;
export declare const GetDeviceSuggestionsQuerySchema: z.ZodObject<{
    q: z.ZodString;
}, z.core.$strip>;
export type GetDeviceSuggestionsQuery = z.infer<typeof GetDeviceSuggestionsQuerySchema>;
export declare const GetDeviceAvailabilityQuerySchema: z.ZodObject<{
    name: z.ZodString;
}, z.core.$strip>;
export type GetDeviceAvailabilityQuery = z.infer<typeof GetDeviceAvailabilityQuerySchema>;
export declare const DesiredStateEventsQuerySchema: z.ZodObject<{
    token: z.ZodString;
}, z.core.$strip>;
export type DesiredStateEventsQuery = z.infer<typeof DesiredStateEventsQuerySchema>;
export declare const RmmPingResponseSchema: z.ZodObject<{
    ping: z.ZodLiteral<"pong">;
    timestamp: z.ZodISODateTime;
}, z.core.$strip>;
export type RmmPingResponse = z.infer<typeof RmmPingResponseSchema>;
//# sourceMappingURL=api.schema.d.ts.map