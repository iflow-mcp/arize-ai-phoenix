"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getExperimentInfo = getExperimentInfo;
const client_1 = require("../client");
const tiny_invariant_1 = __importDefault(require("tiny-invariant"));
/**
 * Returns an object containing the high-level info about an experiment
 */
async function getExperimentInfo({ client: _client, experimentId: experiment_id, }) {
    const client = _client || (0, client_1.createClient)();
    const { data: { data: experimentData } = { data: undefined } } = await client.GET("/v1/experiments/{experiment_id}", {
        params: {
            path: {
                experiment_id,
            },
        },
    });
    (0, tiny_invariant_1.default)(experimentData, "Failed to get experiment");
    return {
        id: experimentData.id,
        datasetId: experimentData.dataset_id,
        datasetVersionId: experimentData.dataset_version_id,
        repetitions: experimentData.repetitions,
        metadata: experimentData.metadata || {},
        projectName: experimentData.project_name || null,
        createdAt: experimentData.created_at,
        updatedAt: experimentData.updated_at,
        exampleCount: experimentData.example_count,
        successfulRunCount: experimentData.successful_run_count,
        failedRunCount: experimentData.failed_run_count,
        missingRunCount: experimentData.missing_run_count,
    };
}
//# sourceMappingURL=getExperimentInfo.js.map