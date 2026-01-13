/**
 * Custom error class for EvoGuard validation failures.
 * Designed to be defensive and informative.
 */
export declare class EvoGuardError extends Error {
    expected: string;
    received: string;
    path: string[];
    constructor(expected: string, received: string, path: string[]);
}
