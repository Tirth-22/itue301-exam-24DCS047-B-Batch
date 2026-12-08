const test = require('node:test');
const assert = require('node:assert/strict');
const {
  calculateFee,
  getNextAppointmentStatus,
  normalizeAppointmentDate
} = require('../utils/appointmentRules');

test('video fee is 80 percent rounded to the nearest rupee', () => {
  assert.equal(calculateFee(500, 'video'), 400);
  assert.equal(calculateFee(501, 'video'), 401);
});

test('in-person fee remains the consultation fee', () => {
  assert.equal(calculateFee(500, 'in-person'), 500);
});

test('appointment dates are normalized to UTC midnight and invalid dates are rejected', () => {
  assert.equal(normalizeAppointmentDate('2026-12-08').toISOString(), '2026-12-08T00:00:00.000Z');
  assert.equal(normalizeAppointmentDate('2026-02-30'), null);
  assert.equal(normalizeAppointmentDate('08/12/2026'), null);
});

test('appointment status can only advance one step and terminal states cannot move', () => {
  assert.equal(getNextAppointmentStatus('booked'), 'checked-in');
  assert.equal(getNextAppointmentStatus('checked-in'), 'in-consultation');
  assert.equal(getNextAppointmentStatus('completed'), null);
  assert.equal(getNextAppointmentStatus('cancelled'), null);
});
