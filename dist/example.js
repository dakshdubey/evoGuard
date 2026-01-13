"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("./index");
// A "Bad Developer" might usually write this:
// function createUser(data) {
//   return db.save(data.name.toUpperCase(), data.age); // CRASH if name is undefined!
// }
// With EvoGuard:
const UserSchema = {
    name: 'string',
    age: 'number',
    // We use 'as const' or explicit Schema typing to ensure compatibility or just rely on new Schema type flexibility.
    // Fixed: 'enum' logic now compatible with Schema type.
    role: ['enum', 'admin', 'user', 'guest'],
    meta: {
        source: 'string?',
        verified: 'boolean?'
    }
}; // as const helps preserve literal types for Enum
// 1. Crash-safe version (throws handled error clearly)
const createUser = (0, index_1.guard)(UserSchema, (user) => {
    // TypeScript knows `user` has name (string), age (number), etc.
    // role is 'admin' | 'user' | 'guest' due to 'as const' and Schema inference!
    console.log(`Creating ${user.role}: ${user.name}`);
});
// 2. Result-based version (no throws)
const safeCreateUser = (0, index_1.safeGuard)(UserSchema, (user) => {
    return `ID-${Date.now()}`;
});
// Usage
const res = safeCreateUser({
    name: 'Daksha',
    age: 25,
    role: 'admin',
    meta: { source: 'web' }
    // verified is optional!
});
if (res.ok) {
    console.log('Success:', res.data);
}
else {
    // console.error requires string argument usually, standard Error has .message
    if (res.error instanceof Error) {
        console.error('Validation Invalid:', res.error.message);
    }
    else {
        console.error('Validation Invalid:', res.error);
    }
}
