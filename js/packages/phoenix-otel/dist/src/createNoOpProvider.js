"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNoOpProvider = createNoOpProvider;
const sdk_trace_node_1 = require("@opentelemetry/sdk-trace-node");
/**
 * For dry runs we create a provider that doesn't export traces.
 */
function createNoOpProvider() {
    const provider = new sdk_trace_node_1.NodeTracerProvider({});
    return provider;
}
//# sourceMappingURL=createNoOpProvider.js.map