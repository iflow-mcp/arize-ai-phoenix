import { ClientFn } from "../types/core.js";
import { DatasetSelector, Example } from "../types/datasets.js";
export type AppendDatasetExamplesParams = ClientFn & {
    /**
     * The dataset to append examples to
     */
    dataset: DatasetSelector;
    /**
     * The examples to append to the dataset
     */
    examples: Example[];
};
export type AppendDatasetExamplesResponse = {
    datasetId: string;
};
/**
 * Append examples to an existing dataset
 * @experimental this interface may change in the future
 */
export declare function appendDatasetExamples({ client: _client, dataset, examples, }: AppendDatasetExamplesParams): Promise<AppendDatasetExamplesResponse>;
//# sourceMappingURL=appendDatasetExamples.d.ts.map