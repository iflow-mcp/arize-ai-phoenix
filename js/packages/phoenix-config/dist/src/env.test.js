"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const env_1 = require("./env");
const vitest_1 = require("vitest");
const _intReturnCheck = true;
const _strReturnCheck = true;
const _headersReturnCheck = true;
const _configPortCheck = true;
const _configGrpcPortCheck = true;
const _configHostCheck = true;
const _configHeadersCheck = true;
const _configEndpointCheck = true;
const _configApiKeyCheck = true;
// Suppress unused variable warnings for type checks
void _intReturnCheck;
void _strReturnCheck;
void _headersReturnCheck;
void _configPortCheck;
void _configGrpcPortCheck;
void _configHostCheck;
void _configHeadersCheck;
void _configEndpointCheck;
void _configApiKeyCheck;
(0, vitest_1.describe)("env", () => {
    // Store original env values
    const originalEnv = {};
    const envKeys = [
        env_1.ENV_PHOENIX_PORT,
        env_1.ENV_PHOENIX_GRPC_PORT,
        env_1.ENV_PHOENIX_HOST,
        env_1.ENV_PHOENIX_CLIENT_HEADERS,
        env_1.ENV_PHOENIX_COLLECTOR_ENDPOINT,
        env_1.ENV_PHOENIX_API_KEY,
    ];
    (0, vitest_1.beforeEach)(() => {
        // Save and clear all Phoenix env vars before each test
        for (const key of envKeys) {
            originalEnv[key] = process.env[key];
            delete process.env[key];
        }
    });
    (0, vitest_1.afterEach)(() => {
        // Restore original env vars after each test
        for (const key of envKeys) {
            if (originalEnv[key] === undefined) {
                delete process.env[key];
            }
            else {
                process.env[key] = originalEnv[key];
            }
        }
    });
    (0, vitest_1.describe)("environment variable constants", () => {
        (0, vitest_1.it)("should export correct environment variable names", () => {
            (0, vitest_1.expect)(env_1.ENV_PHOENIX_PORT).toBe("PHOENIX_PORT");
            (0, vitest_1.expect)(env_1.ENV_PHOENIX_GRPC_PORT).toBe("PHOENIX_GRPC_PORT");
            (0, vitest_1.expect)(env_1.ENV_PHOENIX_HOST).toBe("PHOENIX_HOST");
            (0, vitest_1.expect)(env_1.ENV_PHOENIX_CLIENT_HEADERS).toBe("PHOENIX_CLIENT_HEADERS");
            (0, vitest_1.expect)(env_1.ENV_PHOENIX_COLLECTOR_ENDPOINT).toBe("PHOENIX_COLLECTOR_ENDPOINT");
            (0, vitest_1.expect)(env_1.ENV_PHOENIX_API_KEY).toBe("PHOENIX_API_KEY");
        });
    });
    (0, vitest_1.describe)("getIntFromEnvironment", () => {
        (0, vitest_1.it)("should return undefined when env var is not set", () => {
            const result = (0, env_1.getIntFromEnvironment)("UNSET_VAR");
            (0, vitest_1.expect)(result).toBeUndefined();
        });
        (0, vitest_1.it)("should return undefined when env var is empty string", () => {
            process.env["EMPTY_VAR"] = "";
            const result = (0, env_1.getIntFromEnvironment)("EMPTY_VAR");
            (0, vitest_1.expect)(result).toBeUndefined();
            delete process.env["EMPTY_VAR"];
        });
        (0, vitest_1.it)("should parse valid integer string", () => {
            process.env[env_1.ENV_PHOENIX_PORT] = "6006";
            const result = (0, env_1.getIntFromEnvironment)(env_1.ENV_PHOENIX_PORT);
            (0, vitest_1.expect)(result).toBe(6006);
        });
        (0, vitest_1.it)("should parse zero", () => {
            process.env[env_1.ENV_PHOENIX_PORT] = "0";
            const result = (0, env_1.getIntFromEnvironment)(env_1.ENV_PHOENIX_PORT);
            (0, vitest_1.expect)(result).toBe(0);
        });
        (0, vitest_1.it)("should parse negative integers", () => {
            process.env[env_1.ENV_PHOENIX_PORT] = "-1";
            const result = (0, env_1.getIntFromEnvironment)(env_1.ENV_PHOENIX_PORT);
            (0, vitest_1.expect)(result).toBe(-1);
        });
        (0, vitest_1.it)("should return undefined for non-numeric strings", () => {
            process.env[env_1.ENV_PHOENIX_PORT] = "not-a-number";
            const result = (0, env_1.getIntFromEnvironment)(env_1.ENV_PHOENIX_PORT);
            (0, vitest_1.expect)(result).toBeUndefined();
        });
        (0, vitest_1.it)("should parse integers with leading zeros", () => {
            process.env[env_1.ENV_PHOENIX_PORT] = "007";
            const result = (0, env_1.getIntFromEnvironment)(env_1.ENV_PHOENIX_PORT);
            (0, vitest_1.expect)(result).toBe(7);
        });
        (0, vitest_1.it)("should truncate floating point numbers", () => {
            process.env[env_1.ENV_PHOENIX_PORT] = "6006.5";
            const result = (0, env_1.getIntFromEnvironment)(env_1.ENV_PHOENIX_PORT);
            (0, vitest_1.expect)(result).toBe(6006);
        });
    });
    (0, vitest_1.describe)("getStrFromEnvironment", () => {
        (0, vitest_1.it)("should return undefined when env var is not set", () => {
            const result = (0, env_1.getStrFromEnvironment)("UNSET_VAR");
            (0, vitest_1.expect)(result).toBeUndefined();
        });
        (0, vitest_1.it)("should return empty string when env var is empty", () => {
            process.env["EMPTY_VAR"] = "";
            const result = (0, env_1.getStrFromEnvironment)("EMPTY_VAR");
            (0, vitest_1.expect)(result).toBe("");
            delete process.env["EMPTY_VAR"];
        });
        (0, vitest_1.it)("should return the string value", () => {
            process.env[env_1.ENV_PHOENIX_HOST] = "http://localhost:6006";
            const result = (0, env_1.getStrFromEnvironment)(env_1.ENV_PHOENIX_HOST);
            (0, vitest_1.expect)(result).toBe("http://localhost:6006");
        });
        (0, vitest_1.it)("should preserve whitespace", () => {
            process.env[env_1.ENV_PHOENIX_HOST] = "  spaced  ";
            const result = (0, env_1.getStrFromEnvironment)(env_1.ENV_PHOENIX_HOST);
            (0, vitest_1.expect)(result).toBe("  spaced  ");
        });
    });
    (0, vitest_1.describe)("getHeadersFromEnvironment", () => {
        (0, vitest_1.it)("should return undefined when env var is not set", () => {
            const result = (0, env_1.getHeadersFromEnvironment)("UNSET_VAR");
            (0, vitest_1.expect)(result).toBeUndefined();
        });
        (0, vitest_1.it)("should return undefined when env var is empty string", () => {
            process.env[env_1.ENV_PHOENIX_CLIENT_HEADERS] = "";
            const result = (0, env_1.getHeadersFromEnvironment)(env_1.ENV_PHOENIX_CLIENT_HEADERS);
            (0, vitest_1.expect)(result).toBeUndefined();
        });
        (0, vitest_1.it)("should parse valid JSON headers object", () => {
            const headers = { Authorization: "Bearer token", "X-Custom": "value" };
            process.env[env_1.ENV_PHOENIX_CLIENT_HEADERS] = JSON.stringify(headers);
            const result = (0, env_1.getHeadersFromEnvironment)(env_1.ENV_PHOENIX_CLIENT_HEADERS);
            (0, vitest_1.expect)(result).toEqual(headers);
        });
        (0, vitest_1.it)("should parse empty object", () => {
            process.env[env_1.ENV_PHOENIX_CLIENT_HEADERS] = "{}";
            const result = (0, env_1.getHeadersFromEnvironment)(env_1.ENV_PHOENIX_CLIENT_HEADERS);
            (0, vitest_1.expect)(result).toEqual({});
        });
        (0, vitest_1.it)("should return undefined for invalid JSON", () => {
            process.env[env_1.ENV_PHOENIX_CLIENT_HEADERS] = "not-json";
            const result = (0, env_1.getHeadersFromEnvironment)(env_1.ENV_PHOENIX_CLIENT_HEADERS);
            (0, vitest_1.expect)(result).toBeUndefined();
        });
        (0, vitest_1.it)("should return undefined for JSON array", () => {
            process.env[env_1.ENV_PHOENIX_CLIENT_HEADERS] = '["a", "b"]';
            const result = (0, env_1.getHeadersFromEnvironment)(env_1.ENV_PHOENIX_CLIENT_HEADERS);
            (0, vitest_1.expect)(result).toBeUndefined();
        });
        (0, vitest_1.it)("should return undefined for JSON with non-string values", () => {
            process.env[env_1.ENV_PHOENIX_CLIENT_HEADERS] = '{"key": 123}';
            const result = (0, env_1.getHeadersFromEnvironment)(env_1.ENV_PHOENIX_CLIENT_HEADERS);
            (0, vitest_1.expect)(result).toBeUndefined();
        });
        (0, vitest_1.it)("should return undefined for JSON with nested objects", () => {
            process.env[env_1.ENV_PHOENIX_CLIENT_HEADERS] = '{"key": {"nested": "value"}}';
            const result = (0, env_1.getHeadersFromEnvironment)(env_1.ENV_PHOENIX_CLIENT_HEADERS);
            (0, vitest_1.expect)(result).toBeUndefined();
        });
        (0, vitest_1.it)("should return undefined for JSON null", () => {
            process.env[env_1.ENV_PHOENIX_CLIENT_HEADERS] = "null";
            const result = (0, env_1.getHeadersFromEnvironment)(env_1.ENV_PHOENIX_CLIENT_HEADERS);
            (0, vitest_1.expect)(result).toBeUndefined();
        });
        (0, vitest_1.it)("should return undefined for JSON string primitive", () => {
            process.env[env_1.ENV_PHOENIX_CLIENT_HEADERS] = '"just a string"';
            const result = (0, env_1.getHeadersFromEnvironment)(env_1.ENV_PHOENIX_CLIENT_HEADERS);
            (0, vitest_1.expect)(result).toBeUndefined();
        });
        (0, vitest_1.it)("should return undefined for JSON with mixed value types", () => {
            process.env[env_1.ENV_PHOENIX_CLIENT_HEADERS] =
                '{"valid": "string", "invalid": true}';
            const result = (0, env_1.getHeadersFromEnvironment)(env_1.ENV_PHOENIX_CLIENT_HEADERS);
            (0, vitest_1.expect)(result).toBeUndefined();
        });
    });
    (0, vitest_1.describe)("getEnvironmentConfig", () => {
        (0, vitest_1.it)("should return all undefined values when no env vars are set", () => {
            const config = (0, env_1.getEnvironmentConfig)();
            (0, vitest_1.expect)(config).toEqual({
                PHOENIX_PORT: undefined,
                PHOENIX_GRPC_PORT: undefined,
                PHOENIX_HOST: undefined,
                PHOENIX_CLIENT_HEADERS: undefined,
                PHOENIX_COLLECTOR_ENDPOINT: undefined,
                PHOENIX_API_KEY: undefined,
            });
        });
        (0, vitest_1.it)("should return parsed values when env vars are set", () => {
            process.env[env_1.ENV_PHOENIX_PORT] = "6006";
            process.env[env_1.ENV_PHOENIX_GRPC_PORT] = "4317";
            process.env[env_1.ENV_PHOENIX_HOST] = "http://phoenix.local";
            process.env[env_1.ENV_PHOENIX_CLIENT_HEADERS] =
                '{"Authorization": "Bearer xyz"}';
            process.env[env_1.ENV_PHOENIX_COLLECTOR_ENDPOINT] = "http://collector.local";
            process.env[env_1.ENV_PHOENIX_API_KEY] = "my-api-key";
            const config = (0, env_1.getEnvironmentConfig)();
            (0, vitest_1.expect)(config).toEqual({
                PHOENIX_PORT: 6006,
                PHOENIX_GRPC_PORT: 4317,
                PHOENIX_HOST: "http://phoenix.local",
                PHOENIX_CLIENT_HEADERS: { Authorization: "Bearer xyz" },
                PHOENIX_COLLECTOR_ENDPOINT: "http://collector.local",
                PHOENIX_API_KEY: "my-api-key",
            });
        });
        (0, vitest_1.it)("should return partial config when some env vars are set", () => {
            process.env[env_1.ENV_PHOENIX_PORT] = "8080";
            process.env[env_1.ENV_PHOENIX_API_KEY] = "secret";
            const config = (0, env_1.getEnvironmentConfig)();
            (0, vitest_1.expect)(config.PHOENIX_PORT).toBe(8080);
            (0, vitest_1.expect)(config.PHOENIX_GRPC_PORT).toBeUndefined();
            (0, vitest_1.expect)(config.PHOENIX_HOST).toBeUndefined();
            (0, vitest_1.expect)(config.PHOENIX_CLIENT_HEADERS).toBeUndefined();
            (0, vitest_1.expect)(config.PHOENIX_COLLECTOR_ENDPOINT).toBeUndefined();
            (0, vitest_1.expect)(config.PHOENIX_API_KEY).toBe("secret");
        });
        (0, vitest_1.it)("should have correct property keys matching environment variable names", () => {
            const config = (0, env_1.getEnvironmentConfig)();
            const keys = Object.keys(config);
            (0, vitest_1.expect)(keys).toContain(env_1.ENV_PHOENIX_PORT);
            (0, vitest_1.expect)(keys).toContain(env_1.ENV_PHOENIX_GRPC_PORT);
            (0, vitest_1.expect)(keys).toContain(env_1.ENV_PHOENIX_HOST);
            (0, vitest_1.expect)(keys).toContain(env_1.ENV_PHOENIX_CLIENT_HEADERS);
            (0, vitest_1.expect)(keys).toContain(env_1.ENV_PHOENIX_COLLECTOR_ENDPOINT);
            (0, vitest_1.expect)(keys).toContain(env_1.ENV_PHOENIX_API_KEY);
            (0, vitest_1.expect)(keys).toHaveLength(6);
        });
    });
    (0, vitest_1.describe)("EnvironmentConfig type", () => {
        (0, vitest_1.it)("should allow typed access to config properties", () => {
            process.env[env_1.ENV_PHOENIX_PORT] = "6006";
            process.env[env_1.ENV_PHOENIX_CLIENT_HEADERS] = '{"X-Test": "value"}';
            const config = (0, env_1.getEnvironmentConfig)();
            // These type assertions verify the types are correct at compile time
            const port = config.PHOENIX_PORT;
            const grpcPort = config.PHOENIX_GRPC_PORT;
            const host = config.PHOENIX_HOST;
            const headers = config.PHOENIX_CLIENT_HEADERS;
            const endpoint = config.PHOENIX_COLLECTOR_ENDPOINT;
            const apiKey = config.PHOENIX_API_KEY;
            (0, vitest_1.expect)(port).toBe(6006);
            (0, vitest_1.expect)(grpcPort).toBeUndefined();
            (0, vitest_1.expect)(host).toBeUndefined();
            (0, vitest_1.expect)(headers).toEqual({ "X-Test": "value" });
            (0, vitest_1.expect)(endpoint).toBeUndefined();
            (0, vitest_1.expect)(apiKey).toBeUndefined();
        });
    });
});
//# sourceMappingURL=env.test.js.map