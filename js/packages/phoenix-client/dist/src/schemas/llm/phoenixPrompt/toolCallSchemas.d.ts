import z from "zod";
export declare const phoenixToolCallSchema: z.ZodObject<{
    type: z.ZodLiteral<"tool_call">;
    tool_call_id: z.ZodString;
    tool_call: z.ZodObject<{
        type: z.ZodLiteral<"function">;
        name: z.ZodString;
        arguments: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        name: string;
        type: "function";
        arguments: string;
    }, {
        name: string;
        type: "function";
        arguments: string;
    }>;
}, "strip", z.ZodTypeAny, {
    tool_call: {
        name: string;
        type: "function";
        arguments: string;
    };
    type: "tool_call";
    tool_call_id: string;
}, {
    tool_call: {
        name: string;
        type: "function";
        arguments: string;
    };
    type: "tool_call";
    tool_call_id: string;
}>;
export type PhoenixToolCall = z.infer<typeof phoenixToolCallSchema>;
//# sourceMappingURL=toolCallSchemas.d.ts.map