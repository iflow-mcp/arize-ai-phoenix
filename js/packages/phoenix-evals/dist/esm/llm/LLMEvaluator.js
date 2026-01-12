import { EvaluatorBase } from "../core/EvaluatorBase.js";
/**
 * Base class for llm evaluation metrics / scores
 */
export class LLMEvaluator extends EvaluatorBase {
    constructor({ ...args }) {
        super({ kind: "LLM", ...args });
    }
}
//# sourceMappingURL=LLMEvaluator.js.map