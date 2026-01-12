import { createClient } from "../client.js";
import { getDatasetInfoByName } from "./getDatasetInfoByName.js";
import invariant from "tiny-invariant";
/**
 * Get an overview of the information in a dataset
 * Note: this does not include the examples contained in the dataset
 * Dataset info is not version-specific, only examples are versioned
 */
export async function getDatasetInfo({ client: _client, dataset, }) {
    const client = _client || createClient();
    if ("datasetName" in dataset) {
        return await getDatasetInfoByName({
            client,
            datasetName: dataset.datasetName,
        });
    }
    const datasetResponse = await client.GET("/v1/datasets/{id}", {
        params: {
            path: {
                id: dataset.datasetId,
            },
        },
    });
    invariant(datasetResponse.data?.data, "Failed to get dataset info");
    const datasetInfo = datasetResponse.data.data;
    return {
        id: datasetInfo.id,
        name: datasetInfo.name,
        description: datasetInfo.description || undefined,
        metadata: datasetInfo.metadata,
    };
}
//# sourceMappingURL=getDatasetInfo.js.map