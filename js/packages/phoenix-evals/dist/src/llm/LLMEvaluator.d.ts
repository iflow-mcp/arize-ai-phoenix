import { EvaluatorBase } from "../core/EvaluatorBase";
import { CreateLLMEvaluatorArgs } from "../types";
/**
 * Base class for llm evaluation metrics / scores
 */
export declare abstract class LLMEvaluator<RecordType extends Record<string, unknown>> extends EvaluatorBase<RecordType> {
    constructor({ ...args }: CreateLLMEvaluatorArgs<RecordType>);
}
//# sourceMappingURL=LLMEvaluator.d.ts.map