import { Schema, Infer, Result } from './types';
/**
 * Creates a safe guarded function that NEVER throws.
 * Returns a Result object: { ok: true, data: R } or { ok: false, error: Error }.
 *
 * Use this for high-reliability flows where crashing is not an option.
 */
export declare function safeGuard<S extends Schema, R>(schema: S, fn: (input: Infer<S>) => R): (input: Infer<S>) => Result<R>;
