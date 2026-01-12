import { EvaluatorBase } from "../core/EvaluatorBase.js";
import { CreateLLMEvaluatorArgs } from "../types/index.js";
/**
 * Base class for llm evaluation metrics / scores
 */
export declare abstract class LLMEvaluator<RecordType extends Record<string, unknown>> extends EvaluatorBase<RecordType> {
    constructor({ ...args }: CreateLLMEvaluatorArgs<RecordType>);
}
//# sourceMappingURL=LLMEvaluator.d.ts.map