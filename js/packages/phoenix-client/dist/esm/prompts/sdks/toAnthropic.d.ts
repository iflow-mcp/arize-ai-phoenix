import type { toSDKParamsBase, Variables } from "./types.js";
import type { MessageCreateParams } from "@anthropic-ai/sdk/resources/messages/messages";
export type { MessageCreateParams };
export type ToAnthropicParams<V extends Variables> = toSDKParamsBase<V>;
/**
 * Convert a Phoenix prompt to Anthropic client sdk's message create parameters
 */
export declare const toAnthropic: <V extends Variables = Variables>({ prompt, variables, }: ToAnthropicParams<V>) => MessageCreateParams | null;
//# sourceMappingURL=toAnthropic.d.ts.map