import { createClient } from "../client.js";
import { getDatasetExamples } from "./getDatasetExamples.js";
import { getDatasetInfo } from "./getDatasetInfo.js";
/**
 * Get dataset info and examples from the dataset
 * @param dataset - Dataset selector (ID or name)
 */
export async function getDataset({ client: _client, dataset, }) {
    const client = _client || createClient();
    const [datasetInfo, datasetExamples] = await Promise.all([
        getDatasetInfo({ client, dataset }),
        getDatasetExamples({ client, dataset }),
    ]);
    return {
        ...datasetInfo,
        ...datasetExamples,
    };
}
//# sourceMappingURL=getDataset.js.map