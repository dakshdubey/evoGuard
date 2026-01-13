import { Schema, Infer } from './types';
/**
 * Creates a guarded function that throws an EvoGuardError on invalid input.
 * Use this when you WANT the application to crash or bubble up errors on bad data.
 *
 * @param schema - Schema definition
 * @param fn - Function to execute
 */
export declare function guard<S extends Schema, R>(schema: S, fn: (input: Infer<S>) => R): (input: Infer<S>) => R;
