"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getExperimentEvaluators = getExperimentEvaluators;
const fromPhoenixLLMEvaluator_1 = require("./fromPhoenixLLMEvaluator");
/**
 * A type guard for LLMEvaluator classes.
 * Note: this is not fool proof, and may need to be updated as phoenix-evals evolves.
 */
function isPhoenixLLMEvaluator(evaluator) {
    if (typeof evaluator !== "object" ||
        evaluator === null ||
        !("evaluate" in evaluator) ||
        typeof evaluator.evaluate !== "function" ||
        !("name" in evaluator) ||
        typeof evaluator.name !== "string" ||
        !("kind" in evaluator) ||
        typeof evaluator.kind !== "string" ||
        evaluator.kind !== "LLM") {
        return false;
    }
    // Check if it's a class instance (not a plain object)
    // Phoenix evaluators are class instances, plain evaluators are objects
    const isClassInstance = evaluator.constructor !== Object && evaluator.constructor !== undefined;
    // If it's a class instance, it's definitely a phoenix evaluator
    if (isClassInstance) {
        return true;
    }
    // Otherwise, it's a plain Evaluator object, not a phoenix evaluator
    return false;
}
/**
 * A type guard for Evaluator objects.
 * Note: this is not fool proof, and may need to be updated as the package evolves
 */
function isExperimentEvaluator(evaluator) {
    return (typeof evaluator === "object" &&
        evaluator !== null &&
        "evaluate" in evaluator &&
        typeof evaluator.evaluate === "function" &&
        "name" in evaluator &&
        typeof evaluator.name === "string" &&
        "kind" in evaluator &&
        typeof evaluator.kind === "string" &&
        (evaluator.kind === "CODE" || evaluator.kind === "LLM"));
}
/**
 * A function that normalizes evaluators to be runnable by experiments. This is a best effort to support a variety of evaluator types.
 */
function getExperimentEvaluators(evaluators) {
    return evaluators.map((evaluator) => {
        // Check phoenix evaluators first, as they are more specific
        if (isPhoenixLLMEvaluator(evaluator)) {
            return (0, fromPhoenixLLMEvaluator_1.fromPhoenixLLMEvaluator)(evaluator);
        }
        if (isExperimentEvaluator(evaluator)) {
            return evaluator;
        }
        throw new Error(`Unsupported evaluator: ${JSON.stringify(evaluator)}`);
    });
}
//# sourceMappingURL=getExperimentEvaluators.js.map