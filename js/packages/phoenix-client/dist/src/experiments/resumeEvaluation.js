"use strict";
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resumeEvaluation = resumeEvaluation;
const openinference_semantic_conventions_1 = require("@arizeai/openinference-semantic-conventions");
const phoenix_otel_1 = require("@arizeai/phoenix-otel");
const client_1 = require("../client");
const channel_1 = require("../utils/channel");
const ensureString_1 = require("../utils/ensureString");
const toObjectHeaders_1 = require("../utils/toObjectHeaders");
const getExperimentInfo_js_1 = require("./getExperimentInfo.js");
const helpers_1 = require("./helpers");
const tiny_invariant_1 = __importDefault(require("tiny-invariant"));
/**
 * Error thrown when evaluation is aborted due to a failure in stopOnFirstError mode.
 * This provides semantic context that the abort was intentional, not an infrastructure failure.
 * @internal - Not exported to minimize API surface area
 */
class EvaluationAbortedError extends Error {
    constructor(message, cause) {
        super(message);
        this.name = "EvaluationAbortedError";
        this.cause = cause;
    }
}
/**
 * Error thrown when the producer fails to fetch incomplete evaluations from the server.
 * This is a critical error that should always be surfaced, even in stopOnFirstError=false mode.
 * @internal - Not exported to minimize API surface area
 */
class EvaluationFetchError extends Error {
    constructor(message, cause) {
        super(message);
        this.name = "EvaluationFetchError";
        this.cause = cause;
    }
}
const DEFAULT_PAGE_SIZE = 50;
/**
 * Channel capacity multiplier for producer-consumer buffering.
 * A value of 2 enables pipeline efficiency: workers process batch N while
 * the producer fetches batch N+1, eliminating idle time without excessive
 * memory usage. The channel blocks when full, providing natural backpressure.
 */
const CHANNEL_CAPACITY_MULTIPLIER = 2;
/**
 * Transforms API incomplete evaluation response to IncompleteEvaluation
 */
function buildIncompleteEvaluation(apiResponse) {
    var _a, _b, _c, _d;
    return {
        experimentRun: {
            id: apiResponse.experiment_run.id,
            experimentId: apiResponse.experiment_run.experiment_id,
            datasetExampleId: apiResponse.experiment_run.dataset_example_id,
            output: (_a = apiResponse.experiment_run.output) !== null && _a !== void 0 ? _a : null,
            startTime: new Date(apiResponse.experiment_run.start_time),
            endTime: new Date(apiResponse.experiment_run.end_time),
            error: (_b = apiResponse.experiment_run.error) !== null && _b !== void 0 ? _b : null,
            traceId: (_c = apiResponse.experiment_run.trace_id) !== null && _c !== void 0 ? _c : null,
        },
        datasetExample: {
            id: apiResponse.dataset_example.id,
            input: apiResponse.dataset_example.input,
            output: (_d = apiResponse.dataset_example.output) !== null && _d !== void 0 ? _d : null,
            metadata: apiResponse.dataset_example.metadata || {},
            updatedAt: new Date(apiResponse.dataset_example.updated_at),
        },
        evaluationNames: apiResponse.evaluation_names,
    };
}
/**
 * Determines if an evaluator should run for an incomplete evaluation
 */
function shouldRunEvaluator(evaluator, incompleteEval) {
    // Match evaluator name directly
    return incompleteEval.evaluationNames.includes(evaluator.name);
}
/**
 * Handles fetch errors with helpful version information for unsupported features
 */
async function handleEvaluationFetchError(error, client, featureName) {
    // Check if this is a JSON parse error (likely 404 HTML response from old server)
    const isJsonError = error instanceof SyntaxError &&
        error.message.toLowerCase().includes("json");
    if (isJsonError) {
        // Fetch server version to provide helpful context
        let versionInfo = "";
        try {
            const baseUrl = client.config.baseUrl || "";
            const versionRes = await fetch(`${baseUrl}/arize_phoenix_version`);
            if (versionRes.ok) {
                const version = await versionRes.text();
                versionInfo = ` Your current server version is ${version}.`;
            }
        }
        catch (_a) {
            // Ignore errors fetching version
        }
        throw new Error(`The ${featureName} feature is not available on this Phoenix server. ` +
            "Please upgrade your Phoenix server to use this feature." +
            versionInfo);
    }
    throw error;
}
/**
 * Sets up OpenTelemetry tracer for evaluation tracing
 */
function setupEvaluationTracer({ projectName, baseUrl, headers, useBatchSpanProcessor, diagLogLevel, setGlobalTracerProvider, }) {
    if (!projectName) {
        return null;
    }
    const provider = (0, phoenix_otel_1.register)({
        projectName,
        url: baseUrl,
        headers,
        batch: useBatchSpanProcessor,
        diagLogLevel,
        global: setGlobalTracerProvider,
    });
    const tracer = provider.getTracer(projectName);
    return { provider, tracer };
}
/**
 * Prints evaluation summary to logger
 */
function printEvaluationSummary({ logger, experimentId, totalProcessed, totalCompleted, }) {
    logger.info("\n" + "=".repeat(70));
    logger.info("📊 Evaluation Resume Summary");
    logger.info("=".repeat(70));
    logger.info(`Experiment ID: ${experimentId}`);
    logger.info(`Runs processed: ${totalProcessed}`);
    logger.info(`Evaluations completed: ${totalCompleted}`);
    logger.info("=".repeat(70));
}
/**
 * Resume incomplete evaluations for an experiment.
 *
 * This function identifies which evaluations have not been completed (either missing or failed)
 * and runs the evaluators only for those runs. This is useful for:
 * - Recovering from transient evaluator failures
 * - Adding new evaluators to completed experiments
 * - Completing partially evaluated experiments
 *
 * The function processes incomplete evaluations in batches using pagination to minimize memory usage.
 *
 * Evaluation names are matched to evaluator names. For example, if you pass
 * an evaluator with name "accuracy", it will check for and resume any runs missing the "accuracy" evaluation.
 *
 * **Note:** Multi-output evaluators (evaluators that return an array of results) are not
 * supported for resume operations. Each evaluator should produce a single evaluation
 * result with a name matching the evaluator's name.
 *
 * @throws {Error} Throws different error types based on failure:
 *   - "EvaluationFetchError": Unable to fetch incomplete evaluations from the server.
 *     Always thrown regardless of stopOnFirstError, as it indicates critical infrastructure failure.
 *   - "EvaluationAbortedError": stopOnFirstError=true and an evaluator failed.
 *     Original error preserved in `cause` property.
 *   - Generic Error: Other evaluator execution errors or unexpected failures.
 *
 * @example
 * ```ts
 * import { resumeEvaluation } from "@arizeai/phoenix-client/experiments";
 *
 * // Standard usage: evaluation name matches evaluator name
 * try {
 *   await resumeEvaluation({
 *     experimentId: "exp_123",
 *     evaluators: [{
 *       name: "correctness",
 *       kind: "CODE",
 *       evaluate: async ({ output, expected }) => ({
 *         score: output === expected ? 1 : 0
 *       })
 *     }],
 *   });
 * } catch (error) {
 *   // Handle by error name (no instanceof needed)
 *   if (error.name === "EvaluationFetchError") {
 *     console.error("Failed to connect to server:", error.cause);
 *   } else if (error.name === "EvaluationAbortedError") {
 *     console.error("Evaluation stopped due to error:", error.cause);
 *   } else {
 *     console.error("Unexpected error:", error);
 *   }
 * }
 *
 * // Stop on first error (useful for debugging)
 * await resumeEvaluation({
 *   experimentId: "exp_123",
 *   evaluators: [myEvaluator],
 *   stopOnFirstError: true, // Exit immediately on first failure
 * });
 * ```
 */
async function resumeEvaluation({ client: _client, experimentId, evaluators: _evaluators, logger = console, concurrency = 5, setGlobalTracerProvider = true, useBatchSpanProcessor = true, diagLogLevel, stopOnFirstError = false, }) {
    var _a, _b;
    const client = _client !== null && _client !== void 0 ? _client : (0, client_1.createClient)();
    const pageSize = DEFAULT_PAGE_SIZE;
    // Normalize evaluators to array
    const evaluators = (0, helpers_1.getExperimentEvaluators)(Array.isArray(_evaluators) ? _evaluators : [_evaluators]);
    // Validate inputs
    (0, tiny_invariant_1.default)(evaluators.length > 0, "Must specify at least one evaluator");
    // Get experiment info
    logger.info(`🔍 Checking for incomplete evaluations...`);
    const experiment = await (0, getExperimentInfo_js_1.getExperimentInfo)({ client, experimentId });
    // Initialize tracer (only if experiment has a project_name)
    const baseUrl = client.config.baseUrl;
    (0, tiny_invariant_1.default)(baseUrl, "Phoenix base URL not found. Please set PHOENIX_HOST or set baseUrl on the client.");
    const tracerSetup = setupEvaluationTracer({
        projectName: experiment.projectName,
        baseUrl,
        headers: client.config.headers
            ? (0, toObjectHeaders_1.toObjectHeaders)(client.config.headers)
            : undefined,
        useBatchSpanProcessor,
        diagLogLevel,
        setGlobalTracerProvider,
    });
    const provider = (_a = tracerSetup === null || tracerSetup === void 0 ? void 0 : tracerSetup.provider) !== null && _a !== void 0 ? _a : null;
    const evalTracer = (_b = tracerSetup === null || tracerSetup === void 0 ? void 0 : tracerSetup.tracer) !== null && _b !== void 0 ? _b : null;
    // Build evaluation names list for query - derive from evaluator names
    const evaluationNamesList = evaluators.map((e) => e.name);
    // Create a CSP-style bounded buffer for evaluation distribution
    const evalChannel = new channel_1.Channel(pageSize * CHANNEL_CAPACITY_MULTIPLIER);
    // Abort controller for stopOnFirstError coordination
    const abortController = new AbortController();
    const { signal } = abortController;
    let totalProcessed = 0;
    let totalCompleted = 0;
    let totalFailed = 0;
    // Producer: Fetch incomplete evaluations and send to channel
    async function fetchIncompleteEvaluations() {
        var _a, _b, _c;
        let cursor = null;
        try {
            do {
                // Stop fetching if abort signal received
                if (signal.aborted) {
                    logger.info("🛑 Stopping fetch due to error in evaluation");
                    break;
                }
                let res;
                try {
                    res = await client.GET("/v1/experiments/{experiment_id}/incomplete-evaluations", {
                        params: {
                            path: {
                                experiment_id: experimentId,
                            },
                            query: {
                                cursor,
                                limit: pageSize,
                                evaluation_name: evaluationNamesList,
                            },
                        },
                    });
                }
                catch (error) {
                    // Check for version compatibility issues and throw helpful error
                    try {
                        await handleEvaluationFetchError(error, client, "resume_evaluation");
                        // TypeScript: handleEvaluationFetchError never returns, but add throw for safety
                        throw new Error("handleEvaluationFetchError should never return");
                    }
                    catch (handledError) {
                        // Wrap the error (from handleEvaluationFetchError or original) in semantic error type
                        throw new EvaluationFetchError("Failed to fetch incomplete evaluations from server", handledError instanceof Error ? handledError : undefined);
                    }
                }
                // Check for API errors
                if (res.error) {
                    throw new EvaluationFetchError(`Failed to fetch incomplete evaluations: ${(0, ensureString_1.ensureString)(res.error)}`);
                }
                cursor = (_b = (_a = res.data) === null || _a === void 0 ? void 0 : _a.next_cursor) !== null && _b !== void 0 ? _b : null;
                const batchIncomplete = (_c = res.data) === null || _c === void 0 ? void 0 : _c.data;
                (0, tiny_invariant_1.default)(batchIncomplete, "Failed to fetch incomplete evaluations");
                if (batchIncomplete.length === 0) {
                    if (totalProcessed === 0) {
                        logger.info("✅ No incomplete evaluations found. All evaluations are complete.");
                    }
                    break;
                }
                if (totalProcessed === 0) {
                    logger.info("🧠 Resuming evaluations...");
                }
                // Build evaluation tasks and send to channel
                let batchCount = 0;
                for (const incomplete of batchIncomplete) {
                    // Stop sending items if abort signal received
                    if (signal.aborted) {
                        break;
                    }
                    const incompleteEval = buildIncompleteEvaluation(incomplete);
                    const evaluatorsToRun = evaluators.filter((evaluator) => shouldRunEvaluator(evaluator, incompleteEval));
                    // Flatten: Send one channel item per evaluator
                    for (const evaluator of evaluatorsToRun) {
                        // Stop sending items if abort signal received
                        if (signal.aborted) {
                            break;
                        }
                        await evalChannel.send({ incompleteEval, evaluator });
                        batchCount++;
                        totalProcessed++;
                    }
                }
                logger.info(`Fetched batch of ${batchCount} evaluation tasks (channel buffer: ${evalChannel.length})`);
            } while (cursor !== null && !signal.aborted);
        }
        catch (error) {
            // Re-throw with context preservation
            if (error instanceof EvaluationFetchError) {
                throw error;
            }
            // ChannelError from blocked send() should bubble up naturally
            // (happens when channel closes while producer is blocked)
            if (error instanceof channel_1.ChannelError) {
                throw error;
            }
            // Wrap any unexpected errors from channel operations
            throw new EvaluationFetchError("Unexpected error during evaluation fetch", error instanceof Error ? error : undefined);
        }
        finally {
            evalChannel.close(); // Signal workers we're done
        }
    }
    // Worker: Process evaluations from channel
    async function processEvaluationsFromChannel() {
        var _a, e_1, _b, _c;
        try {
            for (var _d = true, evalChannel_1 = __asyncValues(evalChannel), evalChannel_1_1; evalChannel_1_1 = await evalChannel_1.next(), _a = evalChannel_1_1.done, !_a; _d = true) {
                _c = evalChannel_1_1.value;
                _d = false;
                const item = _c;
                // Stop processing if abort signal received
                if (signal.aborted) {
                    break;
                }
                try {
                    await runSingleEvaluation({
                        client,
                        experimentId,
                        evaluator: item.evaluator,
                        experimentRun: item.incompleteEval.experimentRun,
                        datasetExample: item.incompleteEval.datasetExample,
                        tracer: evalTracer,
                    });
                    totalCompleted++;
                }
                catch (error) {
                    totalFailed++;
                    logger.error(`Failed to run evaluator "${item.evaluator.name}" for run ${item.incompleteEval.experimentRun.id}: ${error}`);
                    // If stopOnFirstError is enabled, abort and re-throw
                    if (stopOnFirstError) {
                        logger.error("🛑 Stopping on first error");
                        abortController.abort();
                        throw error;
                    }
                }
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (!_d && !_a && (_b = evalChannel_1.return)) await _b.call(evalChannel_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
    }
    // Start concurrent execution
    // Wrap in try-finally to ensure channel is always closed, even if Promise.all throws
    let executionError = null;
    try {
        const producerTask = fetchIncompleteEvaluations();
        const workerTasks = Array.from({ length: concurrency }, () => processEvaluationsFromChannel());
        // Wait for producer and all workers to finish
        await Promise.all([producerTask, ...workerTasks]);
    }
    catch (error) {
        // Classify and handle errors based on their nature
        const err = error instanceof Error ? error : new Error(String(error));
        // Always surface producer/infrastructure errors
        if (error instanceof EvaluationFetchError) {
            // Producer failed - this is ALWAYS critical regardless of stopOnFirstError
            logger.error(`❌ Critical: Failed to fetch evaluations from server`);
            executionError = err;
        }
        else if (error instanceof channel_1.ChannelError && signal.aborted) {
            // Channel closed due to intentional abort - wrap in semantic error
            executionError = new EvaluationAbortedError("Evaluation stopped due to error in concurrent evaluator", err);
        }
        else if (stopOnFirstError) {
            // Worker error in stopOnFirstError mode - already logged by worker
            executionError = err;
        }
        else {
            // Unexpected error (not from worker, not from producer fetch)
            // This could be a bug in our code or infrastructure failure
            logger.error(`❌ Unexpected error during evaluation: ${err.message}`);
            executionError = err;
        }
    }
    finally {
        // Ensure channel is closed even if there are unexpected errors
        // This is a safety net in case producer's finally block didn't execute
        if (!evalChannel.isClosed) {
            evalChannel.close();
        }
    }
    // Only show completion message if we didn't stop on error
    if (!executionError) {
        logger.info(`✅ Evaluations completed.`);
    }
    if (totalFailed > 0 && !executionError) {
        logger.info(`⚠️  Warning: ${totalFailed} out of ${totalProcessed} evaluations failed.`);
    }
    // Print summary
    printEvaluationSummary({
        logger,
        experimentId: experiment.id,
        totalProcessed,
        totalCompleted,
    });
    // Flush spans (if tracer was initialized)
    if (provider) {
        await provider.forceFlush();
    }
    // Re-throw error if evaluation failed
    if (executionError) {
        throw executionError;
    }
}
/**
 * Record evaluation results to API.
 */
async function recordEvaluationResults({ client, evaluator, experimentRun, results, error, startTime, endTime, traceId = null, }) {
    var _a, _b, _c, _d;
    if (results) {
        // Success case: record each evaluation result
        for (const singleResult of results) {
            await client.POST("/v1/experiment_evaluations", {
                body: {
                    experiment_run_id: experimentRun.id,
                    name: evaluator.name,
                    annotator_kind: evaluator.kind,
                    result: {
                        score: (_a = singleResult.score) !== null && _a !== void 0 ? _a : null,
                        label: (_b = singleResult.label) !== null && _b !== void 0 ? _b : null,
                        explanation: (_c = singleResult.explanation) !== null && _c !== void 0 ? _c : null,
                        metadata: (_d = singleResult.metadata) !== null && _d !== void 0 ? _d : {},
                    },
                    start_time: startTime.toISOString(),
                    end_time: endTime.toISOString(),
                    error: null,
                    trace_id: traceId,
                },
            });
        }
    }
    else if (error) {
        // Error case: record failed evaluation with evaluator name
        await client.POST("/v1/experiment_evaluations", {
            body: {
                experiment_run_id: experimentRun.id,
                name: evaluator.name,
                annotator_kind: evaluator.kind,
                result: null,
                start_time: startTime.toISOString(),
                end_time: endTime.toISOString(),
                error,
                trace_id: traceId,
            },
        });
    }
}
/**
 * Run a single evaluation and record the result.
 */
async function runSingleEvaluation({ client, experimentId, evaluator, experimentRun, datasetExample, tracer, }) {
    var _a, _b;
    const startTime = new Date();
    // Prepare evaluator inputs
    const taskOutput = (_a = experimentRun.output) !== null && _a !== void 0 ? _a : null;
    const expectedOutput = (_b = datasetExample.output) !== null && _b !== void 0 ? _b : undefined;
    // If no tracer (no project_name), execute without tracing
    if (!tracer) {
        let results;
        let error;
        try {
            const result = await Promise.resolve(evaluator.evaluate({
                input: datasetExample.input,
                output: taskOutput,
                expected: expectedOutput,
                metadata: datasetExample.metadata,
            }));
            results = Array.isArray(result) ? result : [result];
        }
        catch (err) {
            error = err instanceof Error ? err.message : String(err);
            throw err;
        }
        finally {
            const endTime = new Date();
            await recordEvaluationResults({
                client,
                evaluator,
                experimentRun,
                results,
                error,
                startTime,
                endTime,
            });
        }
        return;
    }
    // With tracer: wrap execution in a span for observability
    return tracer.startActiveSpan(`Evaluation: ${evaluator.name}`, async (span) => {
        // Set span attributes for input
        span.setAttributes(Object.assign({ [openinference_semantic_conventions_1.SemanticConventions.OPENINFERENCE_SPAN_KIND]: openinference_semantic_conventions_1.OpenInferenceSpanKind.EVALUATOR, [openinference_semantic_conventions_1.SemanticConventions.INPUT_MIME_TYPE]: openinference_semantic_conventions_1.MimeType.JSON, [openinference_semantic_conventions_1.SemanticConventions.INPUT_VALUE]: (0, ensureString_1.ensureString)({
                input: datasetExample.input,
                output: experimentRun.output,
                expected: datasetExample.output,
                metadata: datasetExample.metadata,
            }) }, (0, phoenix_otel_1.objectAsAttributes)({
            experiment_id: experimentId,
            experiment_run_id: experimentRun.id,
            dataset_example_id: datasetExample.id,
        })));
        let results;
        let error;
        try {
            // Execute the evaluator (only once!)
            const result = await Promise.resolve(evaluator.evaluate({
                input: datasetExample.input,
                output: taskOutput,
                expected: expectedOutput,
                metadata: datasetExample.metadata,
            }));
            results = Array.isArray(result) ? result : [result];
            // Set output span attributes
            span.setAttributes({
                [openinference_semantic_conventions_1.SemanticConventions.OUTPUT_MIME_TYPE]: openinference_semantic_conventions_1.MimeType.JSON,
                [openinference_semantic_conventions_1.SemanticConventions.OUTPUT_VALUE]: (0, ensureString_1.ensureString)(result),
            });
            // Set attributes from first result for span metadata
            if (results[0]) {
                span.setAttributes((0, phoenix_otel_1.objectAsAttributes)(results[0]));
            }
            span.setStatus({ code: phoenix_otel_1.SpanStatusCode.OK });
        }
        catch (err) {
            error = err instanceof Error ? err.message : String(err);
            span.setStatus({
                code: phoenix_otel_1.SpanStatusCode.ERROR,
                message: error,
            });
            span.recordException(err);
            throw err;
        }
        finally {
            const endTime = new Date();
            span.end();
            // Record results to API
            await recordEvaluationResults({
                client,
                evaluator,
                experimentRun,
                results,
                error,
                startTime,
                endTime,
                traceId: span.spanContext().traceId,
            });
        }
    });
}
//# sourceMappingURL=resumeEvaluation.js.map