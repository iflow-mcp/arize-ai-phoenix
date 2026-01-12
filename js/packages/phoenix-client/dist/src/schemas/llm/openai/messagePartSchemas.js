"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.openaiChatPartSchema = exports.openaiChatPartImageSchema = exports.openaiChatPartTextSchema = void 0;
const zod_1 = __importDefault(require("zod"));
/*
 *
 * OpenAI Message Part Schemas
 *
 */
exports.openaiChatPartTextSchema = zod_1.default.object({
    type: zod_1.default.literal("text"),
    text: zod_1.default.string(),
});
exports.openaiChatPartImageSchema = zod_1.default.object({
    type: zod_1.default.literal("image_url"),
    image_url: zod_1.default.object({
        url: zod_1.default.string(),
    }),
});
exports.openaiChatPartSchema = zod_1.default.discriminatedUnion("type", [
    exports.openaiChatPartTextSchema,
    exports.openaiChatPartImageSchema,
]);
//# sourceMappingURL=messagePartSchemas.js.map