"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.objectAsAttributes = objectAsAttributes;
function objectAsAttributes(obj) {
    return Object.fromEntries(Object.entries(obj).filter(([_, value]) => value !== null));
}
//# sourceMappingURL=utils.js.map