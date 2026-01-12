import { ClientFn } from "../types/core.js";
import { DatasetExamples, DatasetSelector } from "../types/datasets.js";
export type GetDatasetExamplesParams = ClientFn & {
    /** Dataset selector (ID, name, or version ID) */
    dataset: DatasetSelector;
};
/**
 * Get examples from a dataset
 * @param dataset - Dataset selector (ID, name, version ID, or splits)
 * @returns Dataset examples
 */
export declare function getDatasetExamples({ client: _client, dataset: datasetSelector, }: GetDatasetExamplesParams): Promise<DatasetExamples>;
//# sourceMappingURL=getDatasetExamples.d.ts.map