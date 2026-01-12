import type { PromptTemplate } from "../types/templating.js";
export type ClassificationEvaluatorConfig = {
    name: string;
    description: string;
    optimizationDirection: "MINIMIZE" | "MAXIMIZE";
    template: PromptTemplate;
    choices: Record<string, number>;
};
//# sourceMappingURL=types.d.ts.map