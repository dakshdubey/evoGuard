import { Schema, Infer } from './types';
import { validate } from './validators';

/**
 * Creates a guarded function that throws an EvoGuardError on invalid input.
 * Use this when you WANT the application to crash or bubble up errors on bad data.
 * 
 * @param schema - Schema definition
 * @param fn - Function to execute
 */
export function guard<S extends Schema, R>(
    schema: S,
    fn: (input: Infer<S>) => R
): (input: Infer<S>) => R {
    return (input: Infer<S>) => {
        validate(schema, input);
        return fn(input);
    };
}
