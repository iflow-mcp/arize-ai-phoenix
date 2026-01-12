import { AnyFn, EvaluatorFn } from "../types/index.js";
/**
 * A function that converts a generic function into an evaluator function
 */
export declare function asEvaluatorFn<RecordType extends Record<string, unknown>>(fn: AnyFn): EvaluatorFn<RecordType>;
//# sourceMappingURL=asEvaluatorFn.d.ts.map