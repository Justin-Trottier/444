const test = require('node:test');
const assert = require('node:assert/strict');

const { Storage, STORAGE_KEYS } = require('../../src/lib/storage');
const { UserModel } = require('../../src/models/user-model');
const { AttendancePaymentModel } = require('../../src/models/attendance-payment-model');
const { PaymentService } = require('../../src/services/attendance-payment-service');
const { AttendancePaymentController } = require('../../src/controllers/attendance-payment-controller');

// Task: T009
function createStorage() {
  const map = new Map();
  return new Storage({
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      map.set(key, String(value));
    },
    removeItem(key) {
      map.delete(key);
    }
  });
}

// Task: T010
function setupController() {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const attendancePaymentModel = new AttendancePaymentModel(storage);
  const service = new PaymentService({ attendancePaymentModel });
  const controller = new AttendancePaymentController({ service, userModel });

  userModel.createUser({ userId: 'attendee-1', username: 'attendee@test.com', passwordHash: 'pw', role: 'AUTHOR', status: 'active' });
  userModel.createSession({ userId: 'attendee-1', role: 'AUTHOR' });

  return { controller, storage, userModel };
}

// Task: T010
test('TC-27: successful payment stores confirmation and ticket', () => {
  const { controller, storage } = setupController();
  const response = controller.post({
    body: {
      userId: 'attendee-1',
      conferenceId: 'conf-2026',
      amountUsd: 200,
      currency: 'USD',
      card: {
        number: '4111111111111111',
        expiry: '09/30',
        cvv: '123',
        holderName: 'Sarah Doe'
      }
    }
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.status, 'success');
  assert.ok(response.body.gatewayTransactionId);

  const attempts = storage.readJson(STORAGE_KEYS.ATTENDANCE_PAYMENT_ATTEMPTS, []);
  const registrations = storage.readJson(STORAGE_KEYS.ATTENDANCE_REGISTRATIONS, []);
  const tickets = storage.readJson(STORAGE_KEYS.ATTENDANCE_TICKETS, []);
  assert.equal(attempts.length, 1);
  assert.equal(attempts[0].gatewayStatus, 'approved');
  assert.equal(registrations[0].paymentStatus, 'paid');
  assert.equal(tickets.length, 1);
});

// Task: T019
test('TC-28: declined payment returns error and creates no ticket', () => {
  const { controller, storage } = setupController();
  const response = controller.post({
    body: {
      userId: 'attendee-1',
      conferenceId: 'conf-2026',
      amountUsd: 200,
      currency: 'USD',
      card: {
        number: '4111111111110000',
        expiry: '09/30',
        cvv: '123',
        holderName: 'John Doe'
      }
    }
  });

  assert.equal(response.statusCode, 402);
  assert.equal(response.body.error, 'payment_declined');

  const tickets = storage.readJson(STORAGE_KEYS.ATTENDANCE_TICKETS, []);
  assert.equal(tickets.length, 0);
});

// Task: T027
test('TC-30: duplicate purchase is blocked after paid registration exists', () => {
  const { controller } = setupController();
  const first = controller.post({
    body: {
      userId: 'attendee-1',
      conferenceId: 'conf-2026',
      amountUsd: 200,
      currency: 'USD',
      card: {
        number: '4111111111111111',
        expiry: '09/30',
        cvv: '123',
        holderName: 'A'
      }
    }
  });

  const second = controller.post({
    body: {
      userId: 'attendee-1',
      conferenceId: 'conf-2026',
      amountUsd: 200,
      currency: 'USD',
      card: {
        number: '4444333322221111',
        expiry: '09/30',
        cvv: '123',
        holderName: 'A'
      }
    }
  });

  assert.equal(first.statusCode, 200);
  assert.equal(second.statusCode, 409);
  assert.equal(second.body.error, 'already_registered');
});
