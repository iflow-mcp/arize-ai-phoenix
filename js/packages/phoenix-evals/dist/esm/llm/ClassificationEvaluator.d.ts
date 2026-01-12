import { ClassificationChoicesMap, CreateClassificationEvaluatorArgs, EvaluatorFn, PromptTemplate, WithPromptTemplate } from "../types/index.js";
import { ObjectMapping } from "../types/data.js";
import { LLMEvaluator } from "./LLMEvaluator.js";
import { LanguageModel } from "ai";
/**
 * An LLM evaluator that performs evaluation via classification
 */
export declare class ClassificationEvaluator<RecordType extends Record<string, unknown>> extends LLMEvaluator<RecordType> implements WithPromptTemplate {
    readonly evaluatorFn: EvaluatorFn<RecordType>;
    readonly promptTemplate: PromptTemplate;
    /**
     * A dynamically computed set of prompt template variables
     */
    private _promptTemplateVariables;
    /**
     * The model to use for classification
     */
    readonly model: LanguageModel;
    /**
     * The choices to classify the example into
     */
    readonly choices: ClassificationChoicesMap;
    constructor(args: CreateClassificationEvaluatorArgs<RecordType>);
    evaluate: (example: RecordType) => Promise<import("../types/index.js").EvaluationResult>;
    /**
     * List out the prompt template variables needed to perform evaluation
     */
    get promptTemplateVariables(): string[];
    /**
     * Binds the input mapping to the evaluator. It makes a a copy of the evaluator and returns it.
     */
    bindInputMapping(inputMapping: ObjectMapping<RecordType>): ClassificationEvaluator<RecordType>;
}
//# sourceMappingURL=ClassificationEvaluator.d.ts.map