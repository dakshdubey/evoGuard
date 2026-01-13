/**
 * Custom error class for EvoGuard validation failures.
 * Designed to be defensive and informative.
 */
export class EvoGuardError extends Error {
    constructor(
        public expected: string,
        public received: string,
        public path: string[]
    ) {
        super(
            `EvoGuard Validation Failed:\n` +
            `  Path: '${path.join('.') || 'root'}'\n` +
            `  Expected: ${expected}\n` +
            `  Received: ${received}`
        );
        this.name = 'EvoGuardError';
    }
}
