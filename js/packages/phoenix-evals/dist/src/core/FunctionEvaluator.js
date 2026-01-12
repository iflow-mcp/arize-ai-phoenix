"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FunctionEvaluator = void 0;
const EvaluatorBase_1 = require("./EvaluatorBase");
/**
 * A class that constructs an evaluator based on an evaluate function.
 */
class FunctionEvaluator extends EvaluatorBase_1.EvaluatorBase {
    constructor(_a) {
        var { evaluateFn } = _a, args = __rest(_a, ["evaluateFn"]);
        super(Object.assign({}, args));
        this.evaluateFn = evaluateFn;
    }
    async evaluate(args) {
        return this.evaluateFn(args);
    }
    bindInputMapping(inputMapping) {
        return new FunctionEvaluator(Object.assign(Object.assign({}, this), { inputMapping }));
    }
}
exports.FunctionEvaluator = FunctionEvaluator;
//# sourceMappingURL=FunctionEvaluator.js.map