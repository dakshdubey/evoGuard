import { Schema } from './types';
/**
 * Validates a value against a schema. Throws if invalid.
 *
 * @param {Schema} schema - The definition of valid types.
 * @param {any} input - The value to check.
 * @param {string[]} path - The current path in the object traversal (used for error messages).
 * @throws {EvoGuardError} If validation fails.
 */
export declare function validate(schema: Schema, input: any, path?: string[]): void;
