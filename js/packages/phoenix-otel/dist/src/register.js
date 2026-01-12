"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = register;
exports.getDefaultSpanProcessor = getDefaultSpanProcessor;
exports.ensureCollectorEndpoint = ensureCollectorEndpoint;
const openinference_semantic_conventions_1 = require("@arizeai/openinference-semantic-conventions");
const openinference_vercel_1 = require("@arizeai/openinference-vercel");
const config_1 = require("./config");
const api_1 = require("@opentelemetry/api");
const exporter_trace_otlp_proto_1 = require("@opentelemetry/exporter-trace-otlp-proto");
const instrumentation_1 = require("@opentelemetry/instrumentation");
const resources_1 = require("@opentelemetry/resources");
const sdk_trace_node_1 = require("@opentelemetry/sdk-trace-node");
/**
 * Registers Phoenix OpenTelemetry tracing with the specified configuration.
 *
 * This function sets up a complete OpenTelemetry tracing pipeline configured
 * to send traces to a Phoenix instance. It creates a NodeTracerProvider with
 * appropriate span processors, resource attributes, and optional instrumentations.
 *
 * The function handles:
 * - Creating and configuring a NodeTracerProvider
 * - Setting up OTLP trace export to Phoenix
 * - Configuring span processors (batch or simple)
 * - Registering instrumentations (if provided)
 * - Setting up resource attributes for project identification
 * - Optional global provider registration
 *
 * @param params - Configuration parameters for Phoenix tracing
 * @returns The configured NodeTracerProvider instance that can be used to create traces
 *
 * @example
 * Basic usage with minimal configuration:
 * ```typescript
 * import { register } from '@arizeai/phoenix-otel';
 *
 * // Uses environment variables for URL and API key
 * const provider = register({
 *   projectName: 'my-application'
 * });
 * ```
 *
 * @example
 * Full configuration with custom settings:
 * ```typescript
 * import { register } from '@arizeai/phoenix-otel';
 * import { HttpInstrumentation } from '@opentelemetry/instrumentation-http';
 * import { ExpressInstrumentation } from '@opentelemetry/instrumentation-express';
 *
 * const provider = register({
 *   projectName: 'my-web-app',
 *   url: 'https://app.phoenix.arize.com',
 *   apiKey: 'phx_1234567890abcdef',
 *   batch: true,
 *   global: true,
 *   instrumentations: [
 *     new HttpInstrumentation(),
 *     new ExpressInstrumentation()
 *   ],
 *   diagLogLevel: DiagLogLevel.INFO
 * });
 * ```
 *
 * @example
 * Custom span processors:
 * ```typescript
 * import { register } from '@arizeai/phoenix-otel';
 * import { BatchSpanProcessor } from '@opentelemetry/sdk-trace-base';
 * import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-proto';
 *
 * const exporter = new OTLPTraceExporter({
 *   url: 'https://app.phoenix.arize.com/v1/traces',
 *   headers: { 'Authorization': 'Bearer your-api-key' }
 * });
 *
 * const provider = register({
 *   projectName: 'my-app',
 *   spanProcessors: [new BatchSpanProcessor(exporter)],
 *   global: false // Manual provider management
 * });
 * ```
 *
 * @example
 * Debugging configuration:
 * ```typescript
 * const provider = register({
 *   projectName: 'debug-app',
 *   url: 'http://localhost:6006',
 *   batch: false, // Immediate span export for debugging
 *   diagLogLevel: DiagLogLevel.DEBUG
 * });
 * ```
 */
function register(params) {
    const { projectName = "default", instrumentations, global = true, diagLogLevel, spanProcessors, } = params;
    if (diagLogLevel) {
        api_1.diag.setLogger(new api_1.DiagConsoleLogger(), diagLogLevel);
    }
    const provider = new sdk_trace_node_1.NodeTracerProvider({
        resource: (0, resources_1.resourceFromAttributes)({
            [openinference_semantic_conventions_1.SEMRESATTRS_PROJECT_NAME]: projectName,
        }),
        spanProcessors: spanProcessors || [getDefaultSpanProcessor(params)],
    });
    if (instrumentations) {
        (0, instrumentation_1.registerInstrumentations)({
            instrumentations,
            tracerProvider: provider,
        });
    }
    if (global) {
        provider.register();
    }
    return provider;
}
/**
 * Creates a default span processor configured for Phoenix OpenTelemetry tracing.
 *
 * This function creates an appropriate span processor (batch or simple) based on
 * the provided configuration parameters. It handles URL normalization, header
 * configuration, and API key authentication automatically.
 *
 * The function will:
 * - Normalize the collector URL to include the `/v1/traces` endpoint if needed
 * - Configure authentication headers using the provided API key
 * - Merge any additional custom headers
 * - Create either a batch or simple span processor based on the `batch` parameter
 *
 * @param params - Configuration parameters for the span processor
 * @param params.url - The URL to the Phoenix server (will be normalized to include `/v1/traces`)
 * @param params.apiKey - The API key for authenticating with the Phoenix instance
 * @param params.headers - Additional headers to include in OTLP requests
 * @param params.batch - Whether to use batching for span processing (recommended for production)
 * @returns A configured SpanProcessor instance ready for use with a NodeTracerProvider
 *
 * @example
 * Basic usage with environment variables:
 * ```typescript
 * const processor = getDefaultSpanProcessor({
 *   batch: true
 * });
 * ```
 *
 * @example
 * Full configuration with custom settings:
 * ```typescript
 * const processor = getDefaultSpanProcessor({
 *   url: 'https://app.phoenix.arize.com',
 *   apiKey: 'phx_1234567890abcdef',
 *   headers: { 'x-custom-header': 'value' },
 *   batch: true
 * });
 * ```
 *
 * @example
 * Debugging configuration with immediate export:
 * ```typescript
 * const processor = getDefaultSpanProcessor({
 *   url: 'http://localhost:6006',
 *   batch: false // Immediate span export for debugging
 * });
 * ```
 *
 * @example
 * Using with custom headers:
 * ```typescript
 * const processor = getDefaultSpanProcessor({
 *   url: 'https://app.phoenix.arize.com',
 *   apiKey: 'your-api-key',
 *   headers: {
 *     'x-api-version': '1.0',
 *     'x-client-name': 'my-app'
 *   },
 *   batch: true
 * });
 * ```
 */
function getDefaultSpanProcessor({ url: paramsUrl, apiKey: paramsApiKey, headers: paramsHeaders = {}, batch = true, }) {
    const url = ensureCollectorEndpoint(paramsUrl || (0, config_1.getEnvCollectorURL)() || "http://localhost:6006");
    const apiKey = paramsApiKey || (0, config_1.getEnvApiKey)();
    const headers = Array.isArray(paramsHeaders)
        ? Object.fromEntries(paramsHeaders)
        : paramsHeaders;
    const configureHeaders = typeof apiKey == "string";
    if (configureHeaders) {
        headers["authorization"] = `Bearer ${apiKey}`;
    }
    const exporter = new exporter_trace_otlp_proto_1.OTLPTraceExporter({
        url,
        headers,
    });
    let spanProcessor;
    if (batch) {
        spanProcessor = new openinference_vercel_1.OpenInferenceBatchSpanProcessor({ exporter });
    }
    else {
        spanProcessor = new openinference_vercel_1.OpenInferenceSimpleSpanProcessor({ exporter });
    }
    return spanProcessor;
}
/**
 * Normalizes a Phoenix server URL to ensure it includes the correct OTLP traces endpoint.
 *
 * This utility function ensures that any Phoenix server URL is properly formatted
 * to include the `/v1/traces` endpoint required for OTLP trace export. It handles
 * various URL formats and automatically appends the endpoint if missing.
 *
 * The function:
 * - Checks if the URL already contains `/v1/traces`
 * - If missing, appends `/v1/traces` to the base URL
 * - Returns a properly formatted URL string
 * - Assumes HTTP over gRPC protocol for OTLP communication
 *
 * @param url - The base URL to the Phoenix server (may or may not include the traces endpoint)
 * @returns A normalized URL string that includes the `/v1/traces` endpoint
 *
 * @example
 * URL without traces endpoint:
 * ```typescript
 * const normalized = ensureCollectorEndpoint('https://app.phoenix.arize.com');
 * // Returns: 'https://app.phoenix.arize.com/v1/traces'
 * ```
 *
 * @example
 * URL that already includes traces endpoint:
 * ```typescript
 * const normalized = ensureCollectorEndpoint('https://app.phoenix.arize.com/v1/traces');
 * // Returns: 'https://app.phoenix.arize.com/v1/traces'
 * ```
 *
 * @example
 * Local development URL:
 * ```typescript
 * const normalized = ensureCollectorEndpoint('http://localhost:6006');
 * // Returns: 'http://localhost:6006/v1/traces'
 * ```
 *
 * @example
 * URL with custom port and path:
 * ```typescript
 * const normalized = ensureCollectorEndpoint('https://phoenix.example.com:8080');
 * // Returns: 'https://phoenix.example.com:8080/v1/traces'
 * ```
 *
 * @example
 * URL with existing path (edge case):
 * ```typescript
 * const normalized = ensureCollectorEndpoint('https://app.phoenix.arize.com/api');
 * // Returns: 'https://app.phoenix.arize.com/api/v1/traces'
 * ```
 */
function ensureCollectorEndpoint(url) {
    if (!url.includes("/v1/traces")) {
        // Ensure the base URL has a trailing slash for proper path concatenation
        // Without this, the URL constructor treats the last segment as a file and replaces it
        const baseUrl = new URL(url);
        if (!baseUrl.pathname.endsWith("/")) {
            baseUrl.pathname += "/";
        }
        // Append v1/traces to the pathname (without leading slash to append, not replace)
        baseUrl.pathname += "v1/traces";
        return baseUrl.toString();
    }
    return new URL(url).toString();
}
//# sourceMappingURL=register.js.map