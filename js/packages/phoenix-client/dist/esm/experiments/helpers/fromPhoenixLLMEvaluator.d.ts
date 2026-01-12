import type { LLMEvaluator } from "@arizeai/phoenix-evals";
import { Evaluator } from "../../types/experiments.js";
/**
 * A function that acts as a bridge, converting phoenix-evals to be experiment evaluator compatible
 * @param phoenixEvaluator
 * @returns an experiment compatible Evaluator
 */
export declare function fromPhoenixLLMEvaluator<RecordType extends Record<string, unknown>>(phoenixLLMEvaluator: LLMEvaluator<RecordType>): Evaluator;
//# sourceMappingURL=fromPhoenixLLMEvaluator.d.ts.map