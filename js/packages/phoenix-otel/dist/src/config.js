"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEnvCollectorURL = getEnvCollectorURL;
exports.getEnvApiKey = getEnvApiKey;
const ENV_PHOENIX_COLLECTOR_ENDPOINT = "PHOENIX_COLLECTOR_ENDPOINT";
const ENV_PHOENIX_API_KEY = "PHOENIX_API_KEY";
/**
 * A utility function that gets the configured collector URL
 * @returns the URL for the phoenix collector endpoint if configured
 */
function getEnvCollectorURL() {
    const phoenixEnvURL = process.env[ENV_PHOENIX_COLLECTOR_ENDPOINT];
    // TODO: support OTEL environment variables
    return phoenixEnvURL;
}
/**
 * A utility function that gets the configured API key for the given phoenix.
 */
function getEnvApiKey() {
    const phoenixEnvApiKey = process.env[ENV_PHOENIX_API_KEY];
    return phoenixEnvApiKey;
}
//# sourceMappingURL=config.js.map