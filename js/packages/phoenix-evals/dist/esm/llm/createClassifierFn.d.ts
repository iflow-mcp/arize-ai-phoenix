import { CreateClassifierArgs, EvaluatorFn } from "../types/evals.js";
/**
 * A function that serves as a factory that will output a classification evaluator function
 */
export declare function createClassifierFn<RecordToEvaluate extends Record<string, unknown>>(args: CreateClassifierArgs): EvaluatorFn<RecordToEvaluate>;
//# sourceMappingURL=createClassifierFn.d.ts.map