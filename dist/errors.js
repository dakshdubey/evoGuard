"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EvoGuardError = void 0;
/**
 * Custom error class for EvoGuard validation failures.
 * Designed to be defensive and informative.
 */
class EvoGuardError extends Error {
    constructor(expected, received, path) {
        super(`EvoGuard Validation Failed:\n` +
            `  Path: '${path.join('.') || 'root'}'\n` +
            `  Expected: ${expected}\n` +
            `  Received: ${received}`);
        this.expected = expected;
        this.received = received;
        this.path = path;
        this.name = 'EvoGuardError';
    }
}
exports.EvoGuardError = EvoGuardError;
