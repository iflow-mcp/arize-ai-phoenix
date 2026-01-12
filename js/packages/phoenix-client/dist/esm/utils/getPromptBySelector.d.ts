import { ClientFn } from "../types/core.js";
import { PromptSelector } from "../types/prompts.js";
/**
 * Parameters for the getPromptBySelector function
 */
export type GetPromptBySelectorParams = ClientFn & {
    /**
     * The prompt to get. Can be in the form of a prompt id, a prompt version id, a prompt name, or a prompt name + tag.
     */
    prompt: PromptSelector;
};
/**
 * Get a prompt from the Phoenix API.
 *
 * if the input is a prompt id, fetch the latest prompt version from the client.
 * if the input is a prompt version id, fetch that prompt version.
 * if the input is a prompt tag and name, fetch the prompt version that has that tag and name.
 * if the input is a prompt name, fetch the latest prompt version from the client.
 *
 * @param params - The parameters to get a prompt.
 * @returns The nearest prompt version that matches the selector, or null if it does not exist.
 */
export declare function getPromptBySelector({ client: _client, prompt, }: GetPromptBySelectorParams): Promise<{
    description?: string | null;
    model_provider: import("../__generated__/api/v1.js").components["schemas"]["ModelProvider"];
    model_name: string;
    template: import("../__generated__/api/v1.js").components["schemas"]["PromptChatTemplate"] | import("../__generated__/api/v1.js").components["schemas"]["PromptStringTemplate"];
    template_type: import("../__generated__/api/v1.js").components["schemas"]["PromptTemplateType"];
    template_format: import("../__generated__/api/v1.js").components["schemas"]["PromptTemplateFormat"];
    invocation_parameters: import("../__generated__/api/v1.js").components["schemas"]["PromptOpenAIInvocationParameters"] | import("../__generated__/api/v1.js").components["schemas"]["PromptAzureOpenAIInvocationParameters"] | import("../__generated__/api/v1.js").components["schemas"]["PromptAnthropicInvocationParameters"] | import("../__generated__/api/v1.js").components["schemas"]["PromptGoogleInvocationParameters"] | import("../__generated__/api/v1.js").components["schemas"]["PromptDeepSeekInvocationParameters"] | import("../__generated__/api/v1.js").components["schemas"]["PromptXAIInvocationParameters"] | import("../__generated__/api/v1.js").components["schemas"]["PromptOllamaInvocationParameters"] | import("../__generated__/api/v1.js").components["schemas"]["PromptAwsInvocationParameters"];
    tools?: import("../__generated__/api/v1.js").components["schemas"]["PromptTools"] | null;
    response_format?: import("../__generated__/api/v1.js").components["schemas"]["PromptResponseFormatJSONSchema"] | null;
    id: string;
} | null>;
//# sourceMappingURL=getPromptBySelector.d.ts.map