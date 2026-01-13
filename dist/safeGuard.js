"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.safeGuard = safeGuard;
const validators_1 = require("./validators");
const errors_1 = require("./errors");
/**
 * Creates a safe guarded function that NEVER throws.
 * Returns a Result object: { ok: true, data: R } or { ok: false, error: Error }.
 *
 * Use this for high-reliability flows where crashing is not an option.
 */
function safeGuard(schema, fn) {
    return (input) => {
        try {
            (0, validators_1.validate)(schema, input);
            const result = fn(input);
            return { ok: true, data: result };
        }
        catch (e) {
            if (e instanceof errors_1.EvoGuardError) {
                return { ok: false, error: e };
            }
            // If the function itself throws, we wrap that too for total safety
            return { ok: false, error: e instanceof Error ? e : new Error(String(e)) };
        }
    };
}
