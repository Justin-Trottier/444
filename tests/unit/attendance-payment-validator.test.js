const test = require('node:test');
const assert = require('node:assert/strict');

const {
  parseExpiry,
  validateAttendancePayment,
  mapGatewayFailure
} = require('../../src/lib/attendance-payment-validator');

// Task: T012
test('T012: payment validation passes for valid card input', () => {
  const result = validateAttendancePayment({
    userId: 'attendee-1',
    conferenceId: 'conf-2026',
    amountUsd: 200,
    currency: 'USD',
    card: {
      number: '4111 1111 1111 1111',
      expiry: '09/30',
      cvv: '123',
      holderName: 'Valid User'
    }
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, []);
  assert.equal(result.normalized.card.number, '4111111111111111');
});

// Task: T021
test('T021: payment validation fails for invalid card number and expired card', () => {
  const result = validateAttendancePayment({
    userId: 'attendee-1',
    conferenceId: 'conf-2026',
    amountUsd: 200,
    currency: 'USD',
    card: {
      number: '4111',
      expiry: '01/20',
      cvv: '1',
      holderName: ''
    }
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.some((entry) => entry.includes('16-digit')));
  assert.ok(result.errors.some((entry) => entry.includes('MM/YY')));
});

// Task: T021
test('T021: parseExpiry accepts two or four-digit year values', () => {
  assert.deepEqual(parseExpiry('09/30'), { month: 9, year: 2030 });
  assert.deepEqual(parseExpiry('09/2030'), { month: 9, year: 2030 });
  assert.equal(parseExpiry('13/30'), null);
});

// Task: T029
test('T029: decline reason map returns user-safe message', () => {
  const message = mapGatewayFailure('declined_insufficient_funds');
  assert.ok(message.toLowerCase().includes('declined'));
});

test('validator: captures missing required fields and unknown gateway error message', () => {
  const result = validateAttendancePayment({
    userId: '',
    conferenceId: '',
    amountUsd: 0,
    currency: 'eur',
    card: {
      number: '123',
      expiry: '13/20',
      cvv: 'x',
      holderName: ''
    }
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.includes('User is required.'));
  assert.ok(result.errors.includes('Conference is required.'));
  assert.ok(result.errors.includes('Amount must be greater than zero.'));
  assert.ok(result.errors.includes('Only USD is accepted for attendance payment.'));
  assert.ok(result.errors.includes('Card holder name is required.'));
  assert.ok(mapGatewayFailure('unknown_error').toLowerCase().includes('transaction failed'));
  assert.equal(parseExpiry('invalid'), null);
});

test('validator: expiry at current month/year is accepted and prior month is rejected', () => {
  const now = new Date();
  const month = String(now.getUTCMonth() + 1).padStart(2, '0');
  const year2 = String(now.getUTCFullYear()).slice(-2);

  const currentValid = validateAttendancePayment({
    userId: 'u1',
    conferenceId: 'c1',
    amountUsd: 1,
    currency: 'USD',
    card: {
      number: '4111111111111111',
      expiry: `${month}/${year2}`,
      cvv: '123',
      holderName: 'Now Valid'
    }
  });
  assert.equal(currentValid.isValid, true);

  const prevMonth = (now.getUTCMonth() === 0 ? 12 : now.getUTCMonth()).toString().padStart(2, '0');
  const prevYear = now.getUTCMonth() === 0 ? String(now.getUTCFullYear() - 1).slice(-2) : year2;
  const currentInvalid = validateAttendancePayment({
    userId: 'u1',
    conferenceId: 'c1',
    amountUsd: 1,
    currency: 'USD',
    card: {
      number: '4111111111111111',
      expiry: `${prevMonth}/${prevYear}`,
      cvv: '123',
      holderName: 'Now Invalid'
    }
  });
  assert.equal(currentInvalid.isValid, false);
});

test('validator: missing card object triggers card-related validation errors', () => {
  const result = validateAttendancePayment({
    userId: 'u1',
    conferenceId: 'c1',
    amountUsd: 100,
    currency: 'USD'
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.some((message) => message.includes('Card number')));
  assert.ok(result.errors.some((message) => message.includes('Card expiry')));
  assert.ok(result.errors.some((message) => message.includes('CVV')));
});
