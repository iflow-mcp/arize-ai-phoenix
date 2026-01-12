"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureString = ensureString;
const safelyStringifyJSON_1 = require("./safelyStringifyJSON");
/**
 * Ensures that a value is a string.
 * If the value is not a string, it will be converted to a string using `safelyStringifyJSON`.
 * @param value - The value to ensure is a string.
 * @returns The value as a string.
 */
function ensureString(value) {
    var _a, _b;
    if (typeof value === "string") {
        return value;
    }
    return (_b = (_a = (0, safelyStringifyJSON_1.safelyStringifyJSON)(value)) === null || _a === void 0 ? void 0 : _a.json) !== null && _b !== void 0 ? _b : "";
}
//# sourceMappingURL=ensureString.js.map