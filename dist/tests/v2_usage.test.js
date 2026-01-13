"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("../index");
console.log('Running EvoGuard v2 tests...');
// 1. Primitive & Optional
// Use as const to help inference if needed, or rely on loose object
const fn1 = (0, index_1.guard)({ opt: 'string?', req: 'number' }, (i) => i.opt || 'def');
try {
    fn1({ req: 1, opt: undefined }); // Clearly undefined to satisfy type if optional key is not inferred
    console.log('[PASS] Optional skipped');
    fn1({ req: 1, opt: 'hi' });
    console.log('[PASS] Optional provided');
}
catch (e) {
    console.error('[FAIL] Optional check', e);
}
try {
    // @ts-ignore
    fn1({ req: 'bad' });
    console.error('[FAIL] Invalid number should throw');
}
catch (e) {
    if (e instanceof index_1.EvoGuardError)
        console.log('[PASS] Caught number mismatch');
}
// 2. SafeGuard
const safeFn = (0, index_1.safeGuard)('number', (n) => n * 2);
const res1 = safeFn(10);
if (res1.ok && res1.data === 20)
    console.log('[PASS] safeGuard success');
else
    console.error('[FAIL] safeGuard success');
// 3. Enum
const allowed = ['enum', 'start', 'stop'];
const action = (0, index_1.guard)(allowed, (a) => a);
action('start');
console.log('[PASS] Enum allowed');
try {
    // @ts-ignore
    action('pause');
    console.error('[FAIL] Enum invalid should throw');
}
catch (e) {
    console.log('[PASS] Enum invalid caught');
}
console.log('Done.');
