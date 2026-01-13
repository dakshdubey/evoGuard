import { Schema, Infer } from './types';
import { validate } from './validators';

/**
 * Creates a guarded version of a function that validates its input at runtime before execution.
 * 
 * @template S - The Schema type.
 * @template R - The return type of the function.
 * @param {S} schema - The validation schema defining expected input structure.
 * @param {function} fn - The function to execute if validation passes.
 * @returns {function} A new function that takes the same input, validates it, and then calls the original function.
 * @throws {GuardError} If the validation fails.
 * 
 * @example
 * const add = guard(['number', 'number'], ([a, b]) => a + b);
 * add([1, 2]); // returns 3
 * add(['1', 2]); // throws GuardError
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
