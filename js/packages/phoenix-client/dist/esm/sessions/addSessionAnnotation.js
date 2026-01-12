import { createClient } from "../client.js";
import { toSessionAnnotationData } from "./types.js";
/**
 * Add an annotation to a session.
 *
 * The annotation can be of type "LLM", "CODE", or "HUMAN" and can include a label, score, and metadata.
 * If an identifier is provided and an annotation with that identifier already exists, it will be updated.
 *
 * @param params - The parameters to add a span annotation
 * @returns The ID of the created or updated annotation
 *
 * @example
 * ```ts
 * const result = await addSessionAnnotation({
 *   sessionAnnotation: {
 *     sessionId: "123abc",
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
export async function addSessionAnnotation({ client: _client, sessionAnnotation, sync = false, }) {
    const client = _client ?? createClient();
    const { data, error } = await client.POST("/v1/session_annotations", {
        params: {
            query: { sync },
        },
        body: {
            data: [toSessionAnnotationData(sessionAnnotation)],
        },
    });
    if (error) {
        throw new Error(`Failed to add session annotation: ${error}`);
    }
    return data?.data?.[0] || null;
}
//# sourceMappingURL=addSessionAnnotation.js.map