# Evo-Guard

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-ISC-green)

**Production-grade runtime input validation for TypeScript.**

Evo-Guard allows you to define strict validation schemas that work at runtime while providing full TypeScript type inference. Validate API payloads, function arguments, and configuration objects with zero external dependencies.

## Features

- 🛡️ **Runtime Validation**: Catch invalid inputs before they crash your app.
- 🚀 **Zero Dependencies**: Lightweight and fast.
- 📘 **TypeScript First**: Automatic type inference from schemas.
- 📦 **Production Ready**: Full JSDoc support, error handling, and clean API.

## Installation

```bash
npm install evo-guard
```

## Quick Start

```typescript
import { guard } from 'evo-guard';

// 1. Define your Logic
const createUser = (input: { name: string; age: number }) => {
  return `User ${input.name} created.`;
};

// 2. Wrap with Guard
const safeCreateUser = guard(
  { name: 'string', age: 'number' },
  createUser
);

// 3. Execute safely
safeCreateUser({ name: 'Alice', age: 30 }); // ✅ Works
safeCreateUser({ name: 'Bob', age: '30' }); // ❌ Throws GuardError
```

## How It Works

```mermaid
graph TD
    A[Caller] -->|Input Data| B(guard Wrapper)
    B -->|Schema + Input| C{validate}
    C -->|Invalid| D[Throw GuardError]
    C -->|Valid| E[Original Function]
    E -->|Result| F[Return Value]
    D -->|Error| A
    F -->|Result| A
```

## API Reference

### `guard(schema, fn)`
Wraps a function with validation logic.

- **schema**: A definition of the expected input.
- **fn**: The function to execute if validation passes.

### Schemas

| Type | Syntax | Example |
|------|--------|---------|
| String | `'string'` | `{ name: 'string' }` |
| Number | `'number'` | `{ age: 'number' }` |
| Boolean | `'boolean'` | `{ isActive: 'boolean' }` |
| Any | `'any'` | `{ data: 'any' }` |
| Array | `[Schema]` | `{ tags: ['string'] }` |
| Object | `{ key: Schema }` | `{ user: { id: 'number' } }` |

## Error Handling

Errors are thrown as `GuardError` instances containing detailed information.

```typescript
try {
  safeFunction(invalidData);
} catch (error) {
  if (error instanceof GuardError) {
    console.error(error.message); // "Invalid input at path 'age': Expected number, received string"
    console.error(error.path);    // ['age']
  }
}
```

## License
ISC
