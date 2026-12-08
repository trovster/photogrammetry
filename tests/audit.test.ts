import test from 'node:test';
// @ts-expect-error plain .mjs tool without type declarations
import { auditPublic } from '../tools/audit-public.mjs';

test('the public-asset audit passes', () => {
  auditPublic();
});
