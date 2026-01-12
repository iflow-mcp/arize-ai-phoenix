import { anthropicMessageSchema } from "./anthropic/messageSchemas.js";
import { anthropicToolCallSchema } from "./anthropic/toolCallSchemas.js";
import { anthropicToolChoiceSchema } from "./anthropic/toolChoiceSchemas.js";
import { anthropicToolDefinitionSchema } from "./anthropic/toolSchemas.js";
import { openAIMessageSchema } from "./openai/messageSchemas.js";
import { openAIToolCallSchema } from "./openai/toolCallSchemas.js";
import { openAIToolChoiceSchema } from "./openai/toolChoiceSchemas.js";
import { openAIToolDefinitionSchema } from "./openai/toolSchemas.js";
import { phoenixMessageSchema } from "./phoenixPrompt/messageSchemas.js";
import { phoenixToolCallSchema } from "./phoenixPrompt/toolCallSchemas.js";
import { phoenixToolChoiceSchema } from "./phoenixPrompt/toolChoiceSchemas.js";
import { phoenixToolDefinitionSchema } from "./phoenixPrompt/toolSchemas.js";
import { vercelAIChatPartToolCallSchema } from "./vercel/messagePartSchemas.js";
import { vercelAIMessageSchema } from "./vercel/messageSchemas.js";
import { vercelAIToolChoiceSchema } from "./vercel/toolChoiceSchemas.js";
import z from "zod";
/**
 * Union of all message formats
 */
export const llmProviderMessageSchema = z.union([
    openAIMessageSchema,
    anthropicMessageSchema,
    phoenixMessageSchema,
    vercelAIMessageSchema,
]);
/**
 * Union of all tool call formats
 *
 * This is useful for functions that need to accept any tool call format
 */
export const llmProviderToolCallSchema = z.union([
    openAIToolCallSchema,
    anthropicToolCallSchema,
    phoenixToolCallSchema,
    vercelAIChatPartToolCallSchema,
]);
/**
 * A union of all the lists of tool call formats
 *
 * This is useful for parsing all of the tool calls in a message
 */
export const llmProviderToolCallsSchema = z.array(llmProviderToolCallSchema);
/**
 * A schema for a tool call that is not in the first class supported format
 *
 * This is used to heuristically find the id, name, and arguments of a tool call
 * based on common patterns in tool calls, allowing us to poke around in an unknown tool call
 * and extract the id, name, and arguments
 */
export const toolCallHeuristicSchema = z.object({
    id: z.string().optional(),
    name: z.string().optional(),
    arguments: z.record(z.unknown()).optional(),
    function: z
        .object({
        name: z.string().optional(),
        arguments: z.record(z.unknown()).optional(),
    })
        .optional(),
});
export const llmProviderToolChoiceSchema = z.union([
    openAIToolChoiceSchema,
    anthropicToolChoiceSchema,
    phoenixToolChoiceSchema,
    vercelAIToolChoiceSchema,
]);
/**
 * Union of all tool call formats
 *
 * This is useful for functions that need to accept any tool definition format
 */
export const llmProviderToolDefinitionSchema = z.union([
    openAIToolDefinitionSchema,
    anthropicToolDefinitionSchema,
    phoenixToolDefinitionSchema,
]);
//# sourceMappingURL=schemas.js.map