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

// Task: T011
function setup({ sessionUserId = 'attendee-1' } = {}) {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const attendancePaymentModel = new AttendancePaymentModel(storage);
  const service = new PaymentService({ attendancePaymentModel });
  const controller = new AttendancePaymentController({ service, userModel });

  userModel.createUser({ userId: 'attendee-1', username: 'attendee@test.com', passwordHash: 'pw', role: 'AUTHOR', status: 'active' });
  userModel.createUser({ userId: 'attendee-2', username: 'attendee2@test.com', passwordHash: 'pw', role: 'AUTHOR', status: 'active' });
  userModel.createSession({ userId: sessionUserId, role: 'AUTHOR' });

  return { controller, storage };
}

// Task: T020
test('TC-29: declined attempt can be retried successfully', () => {
  const { controller, storage } = setup();
  const decline = controller.post({
    body: {
      userId: 'attendee-1',
      conferenceId: 'conf-2026',
      amountUsd: 200,
      currency: 'USD',
      card: {
        number: '4111111111110000',
        expiry: '09/30',
        cvv: '123',
        holderName: 'Retry User'
      }
    }
  });

  const retry = controller.post({
    body: {
      userId: 'attendee-1',
      conferenceId: 'conf-2026',
      amountUsd: 200,
      currency: 'USD',
      card: {
        number: '4111111111111111',
        expiry: '09/30',
        cvv: '123',
        holderName: 'Retry User'
      }
    }
  });

  assert.equal(decline.statusCode, 402);
  assert.equal(retry.statusCode, 200);

  const attempts = storage.readJson(STORAGE_KEYS.ATTENDANCE_PAYMENT_ATTEMPTS, []);
  assert.equal(attempts.length, 2);
  assert.equal(attempts[0].gatewayStatus, 'declined');
  assert.equal(attempts[1].gatewayStatus, 'approved');
});

// Task: T028
test('TC-31 and TC-33: ticket resend works and non-USD currency is rejected', () => {
  const { controller } = setup();
  const invalidCurrency = controller.post({
    body: {
      userId: 'attendee-1',
      conferenceId: 'conf-2026',
      amountUsd: 200,
      currency: 'EUR',
      card: {
        number: '4111111111111111',
        expiry: '09/30',
        cvv: '123',
        holderName: 'Currency User'
      }
    }
  });

  const paid = controller.post({
    body: {
      userId: 'attendee-1',
      conferenceId: 'conf-2026',
      amountUsd: 200,
      currency: 'USD',
      card: {
        number: '4111111111111111',
        expiry: '09/30',
        cvv: '123',
        holderName: 'Currency User'
      }
    }
  });

  const resend = controller.postResend({
    body: {
      conferenceId: 'conf-2026'
    }
  });

  assert.equal(invalidCurrency.statusCode, 400);
  assert.equal(invalidCurrency.body.error, 'invalid_payment_input');
  assert.equal(paid.statusCode, 200);
  assert.equal(resend.statusCode, 200);
  assert.equal(resend.body.status, 'resent');
  assert.equal(resend.body.resendCount, 1);
});

// Task: T020
test('authorization: logged-in attendee cannot pay for another user', () => {
  const { controller } = setup({ sessionUserId: 'attendee-1' });
  const response = controller.post({
    body: {
      userId: 'attendee-2',
      conferenceId: 'conf-2026',
      amountUsd: 200,
      currency: 'USD',
      card: {
        number: '4111111111111111',
        expiry: '09/30',
        cvv: '123',
        holderName: 'Blocked User'
      }
    }
  });

  assert.equal(response.statusCode, 403);
  assert.equal(response.body.error, 'forbidden');
});

test('negative: controller returns 401 when no active session', () => {
  const { controller } = setup();
  controller.userModel.clearCurrentSession();

  const payResponse = controller.post({
    body: {
      userId: 'attendee-1',
      conferenceId: 'conf-2026',
      amountUsd: 200,
      currency: 'USD',
      card: {
        number: '4111111111111111',
        expiry: '09/30',
        cvv: '123',
        holderName: 'No Session User'
      }
    }
  });
  const resendResponse = controller.postResend({ body: { conferenceId: 'conf-2026' } });

  assert.equal(payResponse.statusCode, 401);
  assert.equal(resendResponse.statusCode, 401);
});

test('negative: resend returns not found for missing registration or ticket', () => {
  const { controller, storage } = setup();

  const noRegistration = controller.postResend({ body: { conferenceId: 'conf-2026' } });
  assert.equal(noRegistration.statusCode, 404);
  assert.equal(noRegistration.body.error, 'ticket_not_found');

  const payment = controller.post({
    body: {
      userId: 'attendee-1',
      conferenceId: 'conf-2026',
      amountUsd: 200,
      currency: 'USD',
      card: {
        number: '4111111111111111',
        expiry: '09/30',
        cvv: '123',
        holderName: 'Ticket Missing User'
      }
    }
  });
  assert.equal(payment.statusCode, 200);

  storage.writeJson(STORAGE_KEYS.ATTENDANCE_TICKETS, []);
  const noTicket = controller.postResend({ body: { conferenceId: 'conf-2026' } });
  assert.equal(noTicket.statusCode, 404);
  assert.equal(noTicket.body.error, 'ticket_not_found');
});

test('negative: invalid amount returns fee mismatch error', () => {
  const { controller } = setup();
  const response = controller.post({
    body: {
      userId: 'attendee-1',
      conferenceId: 'conf-2026',
      amountUsd: 199,
      currency: 'USD',
      card: {
        number: '4111111111111111',
        expiry: '09/30',
        cvv: '123',
        holderName: 'Wrong Fee User'
      }
    }
  });

  assert.equal(response.statusCode, 400);
  assert.equal(response.body.error, 'invalid_amount');
});

test('negative: model findRegistration returns matching record', () => {
  const storage = createStorage();
  const model = new AttendancePaymentModel(storage);

  model.createOrUpdatePendingRegistration({ userId: 'attendee-1', conferenceId: 'conf-2026' });
  const found = model.findRegistration({ userId: 'attendee-1', conferenceId: 'conf-2026' });

  assert.equal(found.userId, 'attendee-1');
  assert.equal(found.conferenceId, 'conf-2026');
});

test('controller: postResend handles missing body and calls service with undefined conferenceId', () => {
  const calls = [];
  const controller = new AttendancePaymentController({
    userModel: { getCurrentSession: () => ({ userId: 'attendee-1', role: 'AUTHOR' }) },
    service: {
      payForAttendance() {
        return { statusCode: 200, body: {} };
      },
      resendTicket(input) {
        calls.push(input.conferenceId);
        return { statusCode: 404, body: { error: 'ticket_not_found' } };
      }
    }
  });

  const response = controller.postResend();
  assert.equal(response.statusCode, 404);
  assert.deepEqual(calls, [undefined]);
});

test('service: handles undefined actor/payload values and still returns validation error', () => {
  const storage = createStorage();
  const service = new PaymentService({ attendancePaymentModel: new AttendancePaymentModel(storage) });

  const response = service.payForAttendance({
    actorUserId: undefined,
    payload: {}
  });

  assert.equal(response.statusCode, 400);
  assert.equal(response.body.error, 'invalid_payment_input');
});

test('service: blocks duplicate paid registration path directly', () => {
  const storage = createStorage();
  const model = new AttendancePaymentModel(storage);
  model.createOrUpdatePendingRegistration({ userId: 'attendee-1', conferenceId: 'conf-2026' });
  const registrations = storage.readJson(STORAGE_KEYS.ATTENDANCE_REGISTRATIONS, []);
  registrations[0].paymentStatus = 'paid';
  registrations[0].registrationStatus = 'active';
  storage.writeJson(STORAGE_KEYS.ATTENDANCE_REGISTRATIONS, registrations);

  const service = new PaymentService({ attendancePaymentModel: model });
  const response = service.payForAttendance({
    actorUserId: 'attendee-1',
    payload: {
      userId: 'attendee-1',
      conferenceId: 'conf-2026',
      amountUsd: 200,
      currency: 'USD',
      card: {
        number: '4111111111111111',
        expiry: '09/30',
        cvv: '123',
        holderName: 'Existing Paid User'
      }
    }
  });

  assert.equal(response.statusCode, 409);
  assert.equal(response.body.error, 'already_registered');
});
