"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.openAIToolChoiceSchema = void 0;
const zod_1 = __importDefault(require("zod"));
/**
 * OpenAI's tool choice schema
 *
 * @see https://platform.openAI.com/docs/api-reference/chat/create#chat-create-tool_choice
 */
exports.openAIToolChoiceSchema = zod_1.default.union([
    zod_1.default.literal("auto"),
    zod_1.default.literal("none"),
    zod_1.default.literal("required"),
    zod_1.default.object({
        type: zod_1.default.literal("function"),
        function: zod_1.default.object({ name: zod_1.default.string() }),
    }),
]);
//# sourceMappingURL=toolChoiceSchemas.js.map