/**
 * Base class for all evaluators
 */
export class EvaluatorBase {
    name;
    kind;
    optimizationDirection;
    inputMapping;
    telemetry;
    constructor({ name, kind, optimizationDirection, inputMapping, telemetry, }) {
        this.name = name;
        this.kind = kind;
        this.optimizationDirection = optimizationDirection;
        this.inputMapping = inputMapping;
        this.telemetry = telemetry;
    }
}
//# sourceMappingURL=EvaluatorBase.js.map