/**
 * Safely parse a JSON string
 *
 * @param str - The string to parse
 * @returns An object containing both the parsed JSON and the error if there was one
 */
export declare function safelyParseJSON(str: string): {
    json: any;
    parseError?: undefined;
} | {
    json: null;
    parseError: unknown;
};
//# sourceMappingURL=safelyParseJSON.d.ts.map