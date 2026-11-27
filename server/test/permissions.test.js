import test from 'node:test';
import assert from 'node:assert/strict';
import { isStaff, canAccessTicket } from '../src/utils/permissions.js';

test('only staff and admin count as staff', () => {
  assert.equal(isStaff({ role: 'student' }), false);
  assert.equal(isStaff({ role: 'staff' }), true);
  assert.equal(isStaff({ role: 'admin' }), true);
});

test('students can access only their own tickets', () => {
  const student = { id: 'a', role: 'student' };
  assert.equal(canAccessTicket(student, 'a'), true);
  assert.equal(canAccessTicket(student, 'b'), false);
});

test('staff can access any ticket', () => {
  assert.equal(canAccessTicket({ id: 'a', role: 'staff' }, 'b'), true);
});
