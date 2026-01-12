"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logSessionAnnotations = logSessionAnnotations;
const client_1 = require("../client");
const types_1 = require("./types");
/**
 * Log multiple session annotations in a single request.
 *
 * Each annotation can be of type "LLM", "CODE", or "HUMAN" and can include a label, score, and metadata.
 * If an identifier is provided and an annotation with that identifier already exists, it will be updated.
 *
 * @param params - The parameters to log session annotations
 * @returns The IDs of the created or updated annotations
 *
 * @example
 * ```ts
 * const results = await logSessionAnnotations({
 *   sessionAnnotations: [
 *     {
 *       sessionId: "123abc",
 *       name: "quality_score",
 *       label: "good",
 *       score: 0.95,
 *       annotatorKind: "LLM",
 *       identifier: "custom_id_123",
 *       metadata: {
 *         model: "gpt-4"
 *       }
 *     },
 *     {
 *       sessionId: "456def",
 *       name: "sentiment",
 *       label: "positive",
 *       score: 0.8,
 *       annotatorKind: "CODE"
 *     }
 *   ]
 * });
 * ```
 */
async function logSessionAnnotations({ client: _client, sessionAnnotations, sync = false, }) {
    const client = _client !== null && _client !== void 0 ? _client : (0, client_1.createClient)();
    const { data, error } = await client.POST("/v1/session_annotations", {
        params: {
            query: { sync },
        },
        body: {
            data: sessionAnnotations.map(types_1.toSessionAnnotationData),
        },
    });
    if (error) {
        throw new Error(`Failed to log session annotations: ${error}`);
    }
    return (data === null || data === void 0 ? void 0 : data.data) || [];
}
//# sourceMappingURL=logSessionAnnotations.js.map