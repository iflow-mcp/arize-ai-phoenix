import { ClientFn } from "../types/core.js";
import { AnthropicInvocationParameters, AwsInvocationParameters, AzureOpenAIInvocationParameters, DeepSeekInvocationParameters, GoogleInvocationParameters, OllamaInvocationParameters, OpenAIInvocationParameters, PromptChatMessage, PromptData, PromptVersion, PromptVersionData, XAIInvocationParameters } from "../types/prompts.js";
/**
 * Parameters to create a prompt
 */
export interface CreatePromptParams extends ClientFn, PromptData {
    /**
     * The name of the prompt
     */
    name: string;
    /**
     * The description of the prompt
     */
    description?: string;
    /**
     * Optional metadata for the prompt as a JSON object
     * @example { "environment": "production", "version": "1.0" }
     */
    metadata?: Record<string, unknown>;
    /**
     * The prompt version to push onto the history of the prompt
     */
    version: PromptVersionData;
}
/**
 * Create a prompt and store it in Phoenix.
 *
 * If a prompt with the same name exists, a new version of the prompt will be appended to the history.
 *
 * @param params - The parameters to create a prompt, including optional metadata.
 * @returns The created prompt version.
 * @example
 * ```typescript
 * await createPrompt({
 *   name: "my-prompt",
 *   description: "A helpful prompt",
 *   metadata: { environment: "production", team: "ai" },
 *   version: promptVersion({
 *     modelProvider: "OPENAI",
 *     modelName: "gpt-4",
 *     template: [{ role: "user", content: "Hello {{name}}" }]
 *   })
 * });
 * ```
 */
export declare function createPrompt({ client: _client, version, ...promptParams }: CreatePromptParams): Promise<PromptVersion>;
interface PromptVersionInputBase {
    /**
     * The description of the prompt version.
     */
    description?: string;
    /**
     * The name of the model to use for the prompt version.
     */
    modelName: PromptVersionData["model_name"];
    /**
     * The template for the prompt version.
     * Currently only chat is supported.
     */
    template: PromptChatMessage[];
    /**
     * The format of the template.
     * @default "MUSTACHE"
     */
    templateFormat?: PromptVersionData["template_format"];
}
export interface OpenAIPromptVersionInput extends PromptVersionInputBase {
    modelProvider: "OPENAI";
    invocationParameters?: OpenAIInvocationParameters;
}
export interface AzureOpenAIPromptVersionInput extends PromptVersionInputBase {
    modelProvider: "AZURE_OPENAI";
    invocationParameters?: AzureOpenAIInvocationParameters;
}
export interface AnthropicPromptVersionInput extends PromptVersionInputBase {
    modelProvider: "ANTHROPIC";
    /**
     * The invocation parameters for the prompt version.
     * For Anthropic, the invocation parameters are required since max_tokens is required.
     */
    invocationParameters: AnthropicInvocationParameters;
}
export interface GooglePromptVersionInput extends PromptVersionInputBase {
    modelProvider: "GOOGLE";
    invocationParameters?: GoogleInvocationParameters;
}
export interface DeepSeekPromptVersionInput extends PromptVersionInputBase {
    modelProvider: "DEEPSEEK";
    invocationParameters?: DeepSeekInvocationParameters;
}
export interface XAIPromptVersionInput extends PromptVersionInputBase {
    modelProvider: "XAI";
    invocationParameters?: XAIInvocationParameters;
}
export interface OllamaPromptVersionInput extends PromptVersionInputBase {
    modelProvider: "OLLAMA";
    invocationParameters?: OllamaInvocationParameters;
}
export interface AwsPromptVersionInput extends PromptVersionInputBase {
    modelProvider: "AWS";
    invocationParameters?: AwsInvocationParameters;
}
export type PromptVersionInput = OpenAIPromptVersionInput | AzureOpenAIPromptVersionInput | AnthropicPromptVersionInput | GooglePromptVersionInput | DeepSeekPromptVersionInput | XAIPromptVersionInput | OllamaPromptVersionInput | AwsPromptVersionInput;
/**
 * A helper function to construct a prompt version declaratively.
 *
 * The output of this function can be used to create a prompt version in Phoenix.
 *
 * @param params - The parameters to create a prompt version.
 * @returns Structured prompt version data, not yet persisted to Phoenix.
 */
export declare function promptVersion(params: PromptVersionInput): PromptVersionData;
export {};
//# sourceMappingURL=createPrompt.d.ts.map