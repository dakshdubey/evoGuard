"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.guard = guard;
const validators_1 = require("./validators");
/**
 * Creates a guarded function that throws an EvoGuardError on invalid input.
 * Use this when you WANT the application to crash or bubble up errors on bad data.
 *
 * @param schema - Schema definition
 * @param fn - Function to execute
 */
function guard(schema, fn) {
    return (input) => {
        (0, validators_1.validate)(schema, input);
        return fn(input);
    };
}
