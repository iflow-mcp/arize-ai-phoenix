#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.main = main;
const commander_1 = require("commander");
// Phoenix CLI Main Logic
// This file contains the main CLI functionality
function main() {
    const program = new commander_1.Command();
    program
        .name("px")
        .description("A command-line interface for Phoenix")
        .version("1.0.0");
    program.parse();
}
// Run CLI if this file is executed directly
if (require.main === module) {
    main();
}
//# sourceMappingURL=cli.js.map