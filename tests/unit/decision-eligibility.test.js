const test = require('node:test');
const assert = require('node:assert/strict');

const {
  REQUIRED_REVIEW_COUNT,
  getCompletedReviewCount,
  getDecisionReadiness
} = require('../../src/lib/decision-eligibility');
const {
  Storage,
  getStorage,
  resetStorageSingleton
} = require('../../src/lib/storage');
const { UserModel } = require('../../src/models/user-model');
const { AttendancePaymentModel } = require('../../src/models/attendance-payment-model');
const { AssignRefereeController } = require('../../src/controllers/assign-referee-controller');
const { AttendancePaymentController } = require('../../src/controllers/attendance-payment-controller');
const { EditScheduleController } = require('../../src/controllers/edit-schedule-controller');
const { GenerateScheduleController } = require('../../src/controllers/generate-schedule-controller');
const { MakeDecisionController } = require('../../src/controllers/make-decision-controller');
const { ManuscriptController } = require('../../src/controllers/manuscript-controller');
const { ReviewAssignmentController } = require('../../src/controllers/review-assignment-controller');
const { SubmitReviewController } = require('../../src/controllers/submit-review-controller');
const { AssignRefereeService } = require('../../src/services/assign-referee-service');
const { PaymentService } = require('../../src/services/attendance-payment-service');
const { EditScheduleService } = require('../../src/services/edit-schedule-service');
const { GenerateScheduleService } = require('../../src/services/generate-schedule-service');
const { MakeDecisionService } = require('../../src/services/make-decision-service');
const { ManuscriptService } = require('../../src/services/manuscript-service');
const { ReviewAssignmentService } = require('../../src/services/review-assignment-service');
const { SubmitReviewService } = require('../../src/services/submit-review-service');
const { MakeDecisionModel } = require('../../src/models/make-decision-model');

// Task: T012
test('T012: readiness is true when review count reaches required threshold', () => {
  assert.equal(REQUIRED_REVIEW_COUNT, 3);
  const result = getDecisionReadiness([{ id: 1 }, { id: 2 }, { id: 3 }]);

  assert.equal(result.completedReviewCount, 3);
  assert.equal(result.isDecisionReady, true);
});

// Task: T021
test('T021: readiness is false when fewer than three reviews exist', () => {
  const result = getDecisionReadiness([{ id: 1 }, { id: 2 }]);

  assert.equal(getCompletedReviewCount([{ id: 1 }, { id: 2 }]), 2);
  assert.equal(result.requiredReviewCount, 3);
  assert.equal(result.isDecisionReady, false);
});

test('storage: readJson returns fallback for missing and corrupted values', () => {
  const map = new Map();
  const storage = new Storage({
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

  assert.deepEqual(storage.readJson('missing', { ok: true }), { ok: true });

  storage.setItem('broken', '{not-json');
  assert.deepEqual(storage.readJson('broken', ['fallback']), ['fallback']);

  storage.writeJson('good', { value: 1 });
  assert.deepEqual(storage.readJson('good', null), { value: 1 });
});

test('storage: readJson falls back when JSON.parse throws at runtime', () => {
  const storage = new Storage({
    getItem() {
      return '{"ok":true}';
    },
    setItem() {},
    removeItem() {}
  });

  const originalParse = JSON.parse;
  JSON.parse = () => {
    throw new Error('parse-failure');
  };

  try {
    assert.deepEqual(storage.readJson('any', { fallback: true }), { fallback: true });
  } finally {
    JSON.parse = originalParse;
  }
});

test('storage: singleton driver resolves from memory and localStorage', () => {
  delete globalThis.localStorage;
  delete globalThis.__CMS_MEMORY_STORAGE__;
  resetStorageSingleton();

  const first = getStorage();
  const second = getStorage();
  assert.equal(first, second);
  first.setItem('k', 'v');
  assert.equal(second.getItem('k'), 'v');
  second.removeItem('k');
  assert.equal(first.getItem('k'), null);

  const fakeLocalStorage = {
    store: new Map(),
    getItem(key) {
      return this.store.has(key) ? this.store.get(key) : null;
    },
    setItem(key, value) {
      this.store.set(key, String(value));
    },
    removeItem(key) {
      this.store.delete(key);
    }
  };

  globalThis.localStorage = fakeLocalStorage;
  resetStorageSingleton();
  const resolved = getStorage();
  resolved.setItem('local-key', 'local-value');
  assert.equal(fakeLocalStorage.getItem('local-key'), 'local-value');
  delete globalThis.localStorage;
});

test('user model: handles lookup and session expiration edge cases', () => {
  const map = new Map();
  const storage = new Storage({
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
  const userModel = new UserModel(storage);
  userModel.createUser({
    userId: 'u1',
    username: 'UserOne',
    passwordHash: 'pw',
    role: 'referee',
    status: 'active'
  });
  userModel.createUser({
    userId: 'u2',
    username: 'disabled-user',
    passwordHash: 'pw',
    role: 'author',
    status: 'disabled'
  });
  userModel.createUser({
    userId: 'u3',
    username: 'plain-password',
    password: 'pw2',
    role: 'author',
    status: 'active'
  });

  assert.equal(userModel.findByUsername(''), null);
  assert.equal(userModel.findByUsername(' userone ').userId, 'u1');
  assert.equal(userModel.findById('missing'), null);
  assert.equal(userModel.findByRole('referee').length, 1);
  assert.equal(userModel.verifyCredentials('disabled-user', 'pw'), null);
  assert.equal(userModel.verifyCredentials('UserOne', 'wrong'), null);
  assert.equal(userModel.verifyCredentials('UserOne', 'pw').userId, 'u1');
  assert.equal(userModel.verifyCredentials('plain-password', 'pw2').userId, 'u3');

  userModel.setCurrentSession({
    sessionId: 'expired',
    userId: 'u1',
    role: 'AUTHOR',
    expiresAt: new Date(Date.now() - 1000).toISOString()
  });
  assert.equal(userModel.getCurrentSession(), null);
  assert.equal(userModel.isLoggedIn(), false);
});

test('attendance payment model: returns null when mutating missing records', () => {
  const map = new Map();
  const storage = new Storage({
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
  const model = new AttendancePaymentModel(storage);

  assert.equal(model.findRegistration({ userId: 'u', conferenceId: 'c' }), null);
  assert.equal(model.findPaidRegistration({ userId: 'u', conferenceId: 'c' }), null);
  assert.equal(model.markRegistrationPaid({ registrationId: 'missing', paymentAttemptId: 'pay-1' }), null);
  assert.equal(model.incrementTicketResend('missing-ticket'), null);
});

test('default constructors: controller and service fallback branches are executable', () => {
  delete globalThis.localStorage;
  delete globalThis.__CMS_MEMORY_STORAGE__;
  resetStorageSingleton();

  assert.equal(new AssignRefereeController().get().statusCode, 401);
  assert.equal(new AssignRefereeController().post({ body: {} }).statusCode, 401);
  assert.equal(new AttendancePaymentController().post({ body: {} }).statusCode, 401);
  assert.equal(new AttendancePaymentController().postResend({ body: {} }).statusCode, 401);
  assert.equal(new EditScheduleController().get().statusCode, 401);
  assert.equal(new EditScheduleController().patch({ body: {} }).statusCode, 401);
  assert.equal(new GenerateScheduleController().post({ body: {} }).statusCode, 401);
  assert.equal(new MakeDecisionController().get({ query: { submissionId: 'missing' } }).statusCode, 401);
  assert.equal(new MakeDecisionController().post({ body: {} }).statusCode, 401);
  assert.equal(new ManuscriptController().post({ body: {} }).statusCode, 401);
  assert.equal(new ManuscriptController().postDraft({ body: {} }).statusCode, 401);
  assert.equal(new ReviewAssignmentController().get().statusCode, 401);
  assert.equal(new ReviewAssignmentController().post({ body: {} }).statusCode, 401);
  assert.equal(new SubmitReviewController().post({ body: {} }).statusCode, 401);

  assert.equal(new AssignRefereeService().getViewModel().statusCode, 200);
  assert.equal(new PaymentService().resendTicket({ actorUserId: 'u', conferenceId: 'c' }).statusCode, 404);
  assert.equal(new EditScheduleService().getDraft({ scheduleId: 'missing' }).statusCode, 404);
  assert.equal(new GenerateScheduleService().generate({ conferenceId: 'conf', adminId: 'admin' }).statusCode, 204);
  assert.equal(new MakeDecisionService().getDecisionContext({ submissionId: 'missing' }).statusCode, 404);
  assert.equal(new ManuscriptService().submit({}).statusCode, 401);
  assert.equal(new ReviewAssignmentService().getPendingAssignments('u').statusCode, 200);
  assert.equal(new SubmitReviewService().submit({}).statusCode, 422);
  assert.equal(new MakeDecisionModel().findManuscriptWithReviews('missing'), null);
});
