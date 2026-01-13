import { guard } from '../index';
import { EvoGuardError } from '../errors';
import assert from 'assert';

console.log('Running evo-guard tests...');

// Scenario 1: Basic Object Validation
const createUser = guard(
    { age: 'number', name: 'string' },
    (input) => `User ${input.name} created`
);

try {
    const result = createUser({ age: 20, name: 'Daksha' });
    assert.strictEqual(result, 'User Daksha created');
    console.log('[PASS] Basic Object Validation');
} catch (e: unknown) {
    console.error('[FAIL] Basic Object Validation', e);
    process.exit(1);
}

// Scenario 2: Invalid Input (Type Mismatch)
try {
    // @ts-ignore - testing runtime failure
    createUser({ age: '20', name: 'Daksha' });
    console.error('[FAIL] Invalid Input should have thrown');
    process.exit(1);
} catch (e: unknown) {
    if (e instanceof EvoGuardError) {
        if (e.expected === 'number' && e.path.includes('age')) {
            console.log('[PASS] Invalid Input caught correctly');
        } else {
            console.error('[FAIL] Unexpected error details', e);
            process.exit(1);
        }
    } else {
        console.error('[FAIL] Threw non-EvoGuardError', e);
        process.exit(1);
    }
}

// Scenario 3: Nested Object
const updateConfig = guard(
    { database: { host: 'string', port: 'number' }, active: 'boolean' },
    (config) => config.active
);

try {
    updateConfig({ database: { host: 'localhost', port: 5432 }, active: true });
    console.log('[PASS] Nested Object Validation');
} catch (e: unknown) {
    console.error('[FAIL] Nested Object Validation', e);
    process.exit(1);
}

// Scenario 4: Array Validation
const processTags = guard(
    ['string'],
    (tags) => tags.join(',')
);

try {
    processTags(['a', 'b', 'c']);
    console.log('[PASS] Array Validation');
} catch (e: unknown) {
    console.error('[FAIL] Array Validation', e);
    process.exit(1);
}

// Scenario 5: Array Failure
try {
    // @ts-ignore
    processTags(['a', 1, 'c']);
    console.error('[FAIL] Array failure check should have thrown');
    process.exit(1);
} catch (e: unknown) {
    if (e instanceof EvoGuardError) {
        console.log('[PASS] Array failure caught correctly');
    } else {
        console.error('[FAIL] Array failure threw wrong error', e);
    }
}

console.log('All tests passed!');
