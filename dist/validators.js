"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = validate;
const errors_1 = require("./errors");
/**
 * Validates a value against a schema. Throws if invalid.
 *
 * @param {Schema} schema - The definition of valid types.
 * @param {any} input - The value to check.
 * @param {string[]} path - The current path in the object traversal (used for error messages).
 * @throws {EvoGuardError} If validation fails.
 */
function validate(schema, input, path = []) {
    // 1. Primitive Type Validation
    if (typeof schema === 'string') {
        const isOptional = schema.endsWith('?');
        const baseType = isOptional ? schema.slice(0, -1) : schema;
        if (baseType === 'any')
            return;
        if (isOptional && (input === null || input === undefined))
            return;
        if (baseType === 'array') { // Special case if someone uses 'array' string
            if (!Array.isArray(input))
                throw new errors_1.EvoGuardError('array', typeof input, path);
            return;
        }
        if (typeof input !== baseType) {
            throw new errors_1.EvoGuardError(schema, input === null ? 'null' : typeof input, path);
        }
        return;
    }
    // 2. Enum Validation
    // Check if it's an enum tuple: ['enum', ...values]
    if (Array.isArray(schema) && schema.length > 0 && schema[0] === 'enum') {
        const possibleValues = schema.slice(1);
        if (!possibleValues.includes(input)) {
            throw new errors_1.EvoGuardError(`one of [${possibleValues.join(', ')}]`, String(input), path);
        }
        return;
    }
    // 3. Array Validation
    if (Array.isArray(schema)) {
        if (!Array.isArray(input)) {
            throw new errors_1.EvoGuardError('array', typeof input, path);
        }
        // Support [Type] for arrays of Type
        // Cast strict type
        if (schema.length === 1) {
            const itemSchema = schema[0];
            input.forEach((item, index) => {
                validate(itemSchema, item, [...path, `[${index}]`]);
            });
            return;
        }
        // Support Tuples
        if (input.length !== schema.length) {
            throw new errors_1.EvoGuardError(`tuple of length ${schema.length}`, `array of length ${input.length}`, path);
        }
        schema.forEach((itemSchema, index) => {
            validate(itemSchema, input[index], [...path, `[${index}]`]);
        });
        return;
    }
    // 4. Object Validation
    if (typeof schema === 'object' && schema !== null) {
        if (typeof input !== 'object' || input === null || Array.isArray(input)) {
            throw new errors_1.EvoGuardError('object', input === null ? 'null' : (Array.isArray(input) ? 'array' : typeof input), path);
        }
        for (const key of Object.keys(schema)) {
            validate(schema[key], input[key], [...path, key]);
        }
        return;
    }
}
