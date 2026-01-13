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
export type EnumSchema = readonly ['enum', ...any[]];

/**
 * Defines the structure of the input data to be validated.
 * Recursive definition supporting readonly (as const) objects and arrays.
 */
export type Schema =
    | PrimitiveType
    | EnumSchema
    | { readonly [key: string]: Schema }
    | readonly Schema[];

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
 * Helper to identify optional keys in an object schema.
 */
type OptionalKeys<T> = {
    [K in keyof T]: T[K] extends PrimitiveType
    ? (T[K] extends `${string}?` ? K : never)
    : never
}[keyof T];

type RequiredKeys<T> = {
    [K in keyof T]: T[K] extends PrimitiveType
    ? (T[K] extends `${string}?` ? never : K)
    : K
}[keyof T];


/**
 * Infers the TypeScript type from a given runtime Schema.
 */
export type Infer<T extends Schema> =
    T extends PrimitiveType ? InferPrimitive<T> :
    T extends EnumSchema ? InferEnum<T> :
    T extends readonly (infer U)[] ? (U extends Schema ? Infer<U>[] : never) :
    T extends { readonly [key: string]: Schema } ? (
        { [K in RequiredKeys<T>]: Infer<T[K]> } &
        { [K in OptionalKeys<T>]?: Infer<T[K]> }
    ) :
    never;
