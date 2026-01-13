/**
 * Supported primitive types for validation.
 * Appending '?' makes the field optional (can be null or undefined).
 */
export type PrimitiveType =
    | 'string' | 'number' | 'boolean' | 'any'
    | 'string?' | 'number?' | 'boolean?' | 'any?';

/**
 * Enum definition tuple: ['enum', val1, val2, ...]
 */
export type EnumSchema = ['enum', ...any[]];

/**
 * Defines the structure of the input data to be validated.
 */
export type Schema =
    | PrimitiveType
    | EnumSchema
    | { [key: string]: Schema }
    | Schema[];

/**
 * Result type for safeGuard.
 */
export type Result<T> =
    | { ok: true; data: T }
    | { ok: false; error: Error };

type InferPrimitive<T extends PrimitiveType> =
    T extends 'string' ? string :
    T extends 'number' ? number :
    T extends 'boolean' ? boolean :
    T extends 'any' ? any :
    T extends 'string?' ? string | undefined | null :
    T extends 'number?' ? number | undefined | null :
    T extends 'boolean?' ? boolean | undefined | null :
    T extends 'any?' ? any :
    never;

type InferEnum<T extends EnumSchema> = T[number] extends 'enum' ? never : T[number];

/**
 * Infers the TypeScript type from a given runtime Schema.
 */
export type Infer<T extends Schema> =
    T extends PrimitiveType ? InferPrimitive<T> :
    T extends EnumSchema ? InferEnum<T> :
    T extends Array<infer U> ? (U extends Schema ? Infer<U>[] : never) :
    T extends { [K in keyof T]: Schema } ? { [K in keyof T]: Infer<T[K]> } :
    never;
