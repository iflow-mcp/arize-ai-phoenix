import { ClientFn } from "../types/core";
import { Dataset, DatasetSelector } from "../types/datasets";
export type GetDatasetParams = ClientFn & {
    /** Dataset selector (ID or name) */
    dataset: DatasetSelector;
};
/**
 * Get dataset info and examples from the dataset
 * @param dataset - Dataset selector (ID or name)
 */
export declare function getDataset({ client: _client, dataset, }: GetDatasetParams): Promise<Dataset>;
//# sourceMappingURL=getDataset.d.ts.map