import { Schema, Infer, Result } from './types';
import { validate } from './validators';
import { EvoGuardError } from './errors';

/**
 * Creates a safe guarded function that NEVER throws.
 * Returns a Result object: { ok: true, data: R } or { ok: false, error: Error }.
 * 
 * Use this for high-reliability flows where crashing is not an option.
 */
export function safeGuard<S extends Schema, R>(
    schema: S,
    fn: (input: Infer<S>) => R
): (input: Infer<S>) => Result<R> {
    return (input: Infer<S>): Result<R> => {
        try {
            validate(schema, input);
            const result = fn(input);
            return { ok: true, data: result };
        } catch (e) {
            if (e instanceof EvoGuardError) {
                return { ok: false, error: e };
            }
            // If the function itself throws, we wrap that too for total safety
            return { ok: false, error: e instanceof Error ? e : new Error(String(e)) };
        }
    };
}
