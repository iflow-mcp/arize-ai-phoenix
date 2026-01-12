"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EvaluatorBase = void 0;
/**
 * Base class for all evaluators
 */
class EvaluatorBase {
    constructor({ name, kind, optimizationDirection, inputMapping, telemetry, }) {
        this.name = name;
        this.kind = kind;
        this.optimizationDirection = optimizationDirection;
        this.inputMapping = inputMapping;
        this.telemetry = telemetry;
    }
}
exports.EvaluatorBase = EvaluatorBase;
//# sourceMappingURL=EvaluatorBase.js.map