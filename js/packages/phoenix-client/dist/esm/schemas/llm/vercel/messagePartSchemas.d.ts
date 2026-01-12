import z from "zod";
export declare const vercelAIChatPartTextSchema: z.ZodObject<{
    type: z.ZodLiteral<"text">;
    text: z.ZodString;
}, "strip", z.ZodTypeAny, {
    text: string;
    type: "text";
}, {
    text: string;
    type: "text";
}>;
export type VercelAIChatPartText = z.infer<typeof vercelAIChatPartTextSchema>;
export declare const vercelAIChatPartImageSchema: z.ZodObject<{
    type: z.ZodLiteral<"image">;
    image: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    type: "image";
    image: string;
    mimeType?: string | undefined;
}, {
    type: "image";
    image: string;
    mimeType?: string | undefined;
}>;
export type VercelAIChatPartImage = z.infer<typeof vercelAIChatPartImageSchema>;
export declare const vercelAIChatPartToolCallSchema: z.ZodObject<{
    type: z.ZodLiteral<"tool-call">;
    toolCallId: z.ZodString;
    toolName: z.ZodString;
    input: z.ZodType<import("../../jsonLiteralSchema.js").JSONLiteral, z.ZodTypeDef, import("../../jsonLiteralSchema.js").JSONLiteral>;
}, "strip", z.ZodTypeAny, {
    input: import("../../jsonLiteralSchema.js").JSONLiteral;
    type: "tool-call";
    toolCallId: string;
    toolName: string;
}, {
    input: import("../../jsonLiteralSchema.js").JSONLiteral;
    type: "tool-call";
    toolCallId: string;
    toolName: string;
}>;
export type VercelAIChatPartToolCall = z.infer<typeof vercelAIChatPartToolCallSchema>;
export declare const vercelAIChatPartToolResultSchema: z.ZodObject<{
    type: z.ZodLiteral<"tool-result">;
    toolCallId: z.ZodString;
    toolName: z.ZodString;
    output: z.ZodObject<{
        type: z.ZodLiteral<"text">;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        type: "text";
    }, {
        value: string;
        type: "text";
    }>;
}, "strip", z.ZodTypeAny, {
    output: {
        value: string;
        type: "text";
    };
    type: "tool-result";
    toolCallId: string;
    toolName: string;
}, {
    output: {
        value: string;
        type: "text";
    };
    type: "tool-result";
    toolCallId: string;
    toolName: string;
}>;
export type VercelAIChatPartToolResult = z.infer<typeof vercelAIChatPartToolResultSchema>;
export declare const vercelAIChatPartSchema: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
    type: z.ZodLiteral<"text">;
    text: z.ZodString;
}, "strip", z.ZodTypeAny, {
    text: string;
    type: "text";
}, {
    text: string;
    type: "text";
}>, z.ZodObject<{
    type: z.ZodLiteral<"image">;
    image: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    type: "image";
    image: string;
    mimeType?: string | undefined;
}, {
    type: "image";
    image: string;
    mimeType?: string | undefined;
}>, z.ZodObject<{
    type: z.ZodLiteral<"tool-call">;
    toolCallId: z.ZodString;
    toolName: z.ZodString;
    input: z.ZodType<import("../../jsonLiteralSchema.js").JSONLiteral, z.ZodTypeDef, import("../../jsonLiteralSchema.js").JSONLiteral>;
}, "strip", z.ZodTypeAny, {
    input: import("../../jsonLiteralSchema.js").JSONLiteral;
    type: "tool-call";
    toolCallId: string;
    toolName: string;
}, {
    input: import("../../jsonLiteralSchema.js").JSONLiteral;
    type: "tool-call";
    toolCallId: string;
    toolName: string;
}>, z.ZodObject<{
    type: z.ZodLiteral<"tool-result">;
    toolCallId: z.ZodString;
    toolName: z.ZodString;
    output: z.ZodObject<{
        type: z.ZodLiteral<"text">;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        type: "text";
    }, {
        value: string;
        type: "text";
    }>;
}, "strip", z.ZodTypeAny, {
    output: {
        value: string;
        type: "text";
    };
    type: "tool-result";
    toolCallId: string;
    toolName: string;
}, {
    output: {
        value: string;
        type: "text";
    };
    type: "tool-result";
    toolCallId: string;
    toolName: string;
}>]>;
export type VercelAIChatPart = z.infer<typeof vercelAIChatPartSchema>;
//# sourceMappingURL=messagePartSchemas.d.ts.map