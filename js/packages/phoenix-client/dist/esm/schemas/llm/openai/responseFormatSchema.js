import { jsonSchemaZodSchema } from "../../jsonSchema.js";
import z from "zod";
/*
 *
 * Reponse format zod schemas
 *
 */
/**
 * OpenAI response format schema
 */
export const openaiResponseFormatSchema = z.object({
    type: z.literal("json_schema"),
    json_schema: z.object({
        name: z.string(),
        description: z.string().optional(),
        schema: jsonSchemaZodSchema,
    }),
});
//# sourceMappingURL=responseFormatSchema.js.map