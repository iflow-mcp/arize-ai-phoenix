"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addSpanAnnotation = addSpanAnnotation;
const client_1 = require("../client");
const types_1 = require("./types");
/**
 * Add an annotation to a span.
 *
 * The annotation can be of type "LLM", "CODE", or "HUMAN" and can include a label, score, and metadata.
 * If an identifier is provided and an annotation with that identifier already exists, it will be updated.
 *
 * @param params - The parameters to add a span annotation
 * @returns The ID of the created or updated annotation
 *
 * @example
 * ```ts
 * const result = await addSpanAnnotation({
 *   spanAnnotation: {
 *     spanId: "123abc",
 *     name: "quality_score",
 *     label: "good",
 *     score: 0.95,
 *     annotatorKind: "LLM",
 *     identifier: "custom_id_123",
 *     metadata: {
 *       model: "gpt-4"
 *     }
 *   }
 * });
 * ```
 */
async function addSpanAnnotation({ client: _client, spanAnnotation, sync = false, }) {
    var _a;
    const client = _client !== null && _client !== void 0 ? _client : (0, client_1.createClient)();
    const { data, error } = await client.POST("/v1/span_annotations", {
        params: {
            query: { sync },
        },
        body: {
            data: [(0, types_1.toSpanAnnotationData)(spanAnnotation)],
        },
    });
    if (error) {
        throw new Error(`Failed to add span annotation: ${error}`);
    }
    return ((_a = data === null || data === void 0 ? void 0 : data.data) === null || _a === void 0 ? void 0 : _a[0]) || null;
}
//# sourceMappingURL=addSpanAnnotation.js.map