import { ClassificationResult, WithLLM } from "../types/evals.js";
import { WithTelemetry } from "../types/otel.js";
import type { WithPrompt } from "../types/prompts.js";
export type ClassifyArgs = WithLLM & WithTelemetry & WithPrompt & {
    /**
     * The labels to classify the example into. E.x. ["correct", "incorrect"]
     */
    labels: [string, ...string[]];
    /**
     * The name of the schema for generating the label and explanation.
     */
    schemaName?: string;
    /**
     * The description of the schema for generating the label and explanation.
     */
    schemaDescription?: string;
};
/**
 * A function that leverages an llm to perform a classification
 */
export declare function generateClassification(args: ClassifyArgs): Promise<ClassificationResult>;
//# sourceMappingURL=generateClassification.d.ts.map