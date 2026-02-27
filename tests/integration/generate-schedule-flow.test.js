const test = require('node:test');
const assert = require('node:assert/strict');

const { Storage, STORAGE_KEYS } = require('../../src/lib/storage');
const { UserModel } = require('../../src/models/user-model');
const { ManuscriptModel } = require('../../src/models/manuscript-model');
const { ScheduleModel } = require('../../src/models/generate-schedule-model');
const { GenerateScheduleService } = require('../../src/services/generate-schedule-service');
const { GenerateScheduleController } = require('../../src/controllers/generate-schedule-controller');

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
function setup({ sessionRole = 'EDITOR', acceptedCount = 2, submittedCount = 1 } = {}) {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);
  const scheduleModel = new ScheduleModel(storage);
  const service = new GenerateScheduleService({ scheduleModel });
  const controller = new GenerateScheduleController({ service, userModel });

  userModel.createUser({ userId: 'editor-1', username: 'editor@test.com', passwordHash: 'pw', role: 'EDITOR', status: 'active' });
  userModel.createUser({ userId: 'admin-1', username: 'admin@test.com', passwordHash: 'pw', role: 'ADMIN', status: 'active' });
  userModel.createUser({ userId: 'author-1', username: 'author1@test.com', passwordHash: 'pw', role: 'AUTHOR', status: 'active' });
  userModel.createUser({ userId: 'author-2', username: 'author2@test.com', passwordHash: 'pw', role: 'AUTHOR', status: 'active' });

  for (let i = 0; i < acceptedCount; i += 1) {
    manuscriptModel.createSubmission({
      submissionId: `acc-${i + 1}`,
      authorUserId: i % 2 === 0 ? 'author-1' : 'author-2',
      title: `Accepted ${i + 1}`,
      authors: `Author ${i + 1}`,
      affiliation: 'CMS',
      contactEmail: `acc${i + 1}@test.com`,
      abstract: 'Accepted abstract',
      keywords: 'AI',
      status: 'accepted'
    });
  }

  for (let i = 0; i < submittedCount; i += 1) {
    manuscriptModel.createSubmission({
      submissionId: `sub-${i + 1}`,
      authorUserId: 'author-1',
      title: `Submitted ${i + 1}`,
      authors: `Author S${i + 1}`,
      affiliation: 'CMS',
      contactEmail: `sub${i + 1}@test.com`,
      abstract: 'Submitted abstract',
      keywords: 'ML',
      status: 'submitted'
    });
  }

  userModel.createSession({ userId: 'editor-1', role: sessionRole });
  return { controller, storage, userModel };
}

// Task: T011
test('T011: generation flow persists schedule and dispatches for accepted papers only', () => {
  const { controller, storage } = setup({ acceptedCount: 2, submittedCount: 2 });
  const response = controller.post({ body: { conferenceId: 'conf-2026' } });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.status, 'success');
  assert.equal(response.body.assignments.length, 2);

  const requests = storage.readJson(STORAGE_KEYS.SCHEDULE_REQUESTS, []);
  const schedules = storage.readJson(STORAGE_KEYS.GENERATED_SCHEDULES, []);
  const dispatches = storage.readJson(STORAGE_KEYS.SCHEDULE_DISPATCHES, []);

  assert.equal(requests.length, 1);
  assert.equal(requests[0].acceptedPaperCount, 2);
  assert.equal(requests[0].generationStatus, 'success');

  assert.equal(schedules.length, 1);
  assert.equal(schedules[0].sessionCount, 2);

  assert.equal(dispatches.length, 2);
  assert.ok(dispatches.every((entry) => entry.deliveryStatus === 'sent'));
});

// Task: T020
test('T020: non-editor/admin role is forbidden for schedule generation', () => {
  const { controller, userModel } = setup({ acceptedCount: 1, submittedCount: 0 });
  userModel.createSession({ userId: 'author-1', role: 'AUTHOR' });

  const response = controller.post({ body: { conferenceId: 'conf-2026' } });
  assert.equal(response.statusCode, 403);
  assert.equal(response.body.error, 'forbidden');
});

// Task: T028
test('T028: conflict outcome is returned when scheduling capacity is insufficient', () => {
  const { controller } = setup({ acceptedCount: 13, submittedCount: 0 });
  const response = controller.post({ body: { conferenceId: 'conf-2026' } });

  assert.equal(response.statusCode, 409);
  assert.equal(response.body.error, 'scheduling_conflict');
});
