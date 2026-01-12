import { PromptTemplate } from "../types/templating.js";
type GetTemplateVariableArgs = {
    template: PromptTemplate;
};
/**
 * Parse out the template variables of a prompt
 * @param {GetTemplateVariableArgs} args
 * @returns {string[]} a list of prompt template variables
 */
export declare function getTemplateVariables(args: GetTemplateVariableArgs): string[];
export {};
//# sourceMappingURL=getTemplateVariables.d.ts.map