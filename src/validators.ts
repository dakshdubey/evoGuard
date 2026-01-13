import { Schema } from './types';
import { GuardError } from './errors';

/**
 * Validates a value against a schema. Throws if invalid.
 * 
 * @param {Schema} schema - The definition of valid types.
 * @param {any} input - The value to check.
 * @param {string[]} path - The current path in the object traversal (used for error messages).
 * @throws {GuardError} If validation fails.
 */
export function validate(schema: Schema, input: any, path: string[] = []): void {
    if (schema === 'any') return;

    if (typeof schema === 'string') {
        if (typeof input !== schema) {
            throw new GuardError(schema, typeof input, path);
        }
        return;
    }

    if (Array.isArray(schema)) {
        if (!Array.isArray(input)) {
            throw new GuardError('array', typeof input, path);
        }

        // Support [Type] for arrays of Type
        if (schema.length === 1) {
            const itemSchema = schema[0];
            input.forEach((item, index) => {
                validate(itemSchema, item, [...path, index.toString()]);
            });
            return;
        }

        // Support tuples if schema length > 1
        if (schema.length > 1) {
            if (input.length !== schema.length) {
                throw new GuardError(`tuple of length ${schema.length}`, `array of length ${input.length}`, path);
            }
            schema.forEach((itemSchema, index) => {
                validate(itemSchema, input[index], [...path, index.toString()]);
            });
            return;
        }

        return;
    }

    if (typeof schema === 'object' && schema !== null) {
        if (typeof input !== 'object' || input === null || Array.isArray(input)) {
            throw new GuardError('object', input === null ? 'null' : (Array.isArray(input) ? 'array' : typeof input), path);
        }

        for (const key of Object.keys(schema)) {
            validate(schema[key], input[key], [...path, key]);
        }
        return;
    }
}
