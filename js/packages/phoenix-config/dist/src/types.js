"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isHeaders = isHeaders;
function isHeaders(value) {
    const isObject = typeof value === "object" && value !== null && !Array.isArray(value);
    if (!isObject) {
        return false;
    }
    return Object.values(value).every((value) => typeof value === "string");
}
//# sourceMappingURL=types.js.map