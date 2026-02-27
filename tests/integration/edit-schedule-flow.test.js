const test = require('node:test');
const assert = require('node:assert/strict');

const { Storage, STORAGE_KEYS } = require('../../src/lib/storage');
const { UserModel } = require('../../src/models/user-model');
const { ScheduleModel } = require('../../src/models/generate-schedule-model');
const { EditScheduleService } = require('../../src/services/edit-schedule-service');
const { EditScheduleController } = require('../../src/controllers/edit-schedule-controller');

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
function setup({ role = 'EDITOR' } = {}) {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const scheduleModel = new ScheduleModel(storage);
  const service = new EditScheduleService({ scheduleModel });
  const controller = new EditScheduleController({ service, userModel });

  userModel.createUser({ userId: 'editor-1', username: 'editor@test.com', passwordHash: 'pw', role: 'EDITOR', status: 'active' });
  userModel.createUser({ userId: 'admin-1', username: 'admin@test.com', passwordHash: 'pw', role: 'ADMIN', status: 'active' });
  userModel.createUser({ userId: 'author-1', username: 'author@test.com', passwordHash: 'pw', role: 'AUTHOR', status: 'active' });
  userModel.createSession({ userId: 'editor-1', role });

  const generated = scheduleModel.saveGeneratedSchedule({
    requestId: 'req-1',
    conferenceId: 'conf-2026',
    assignments: [
      {
        scheduleItemId: 'slot_1',
        submissionId: 'sub-1',
        title: 'Paper 1',
        authors: 'Author 1',
        room: 'Room A',
        timeslot: '09:00-09:30'
      },
      {
        scheduleItemId: 'slot_2',
        submissionId: 'sub-2',
        title: 'Paper 2',
        authors: 'Author 2',
        room: 'Room B',
        timeslot: '09:00-09:30'
      }
    ],
    htmlContent: '<table></table>'
  });

  return { controller, storage, userModel, generated };
}

// Task: T011
test('T011: final schedule save persists edited assignments and publishes schedule', () => {
  const { controller, storage, generated } = setup({ role: 'EDITOR' });

  const response = controller.patch({
    body: {
      scheduleId: generated.scheduleId,
      changes: [{ sessionId: 'slot_2', newRoomId: 'Room C', newTimeslot: '09:30-10:00' }],
      publish: true
    }
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.status, 'success');
  assert.equal(response.body.published, true);

  const finals = storage.readJson(STORAGE_KEYS.FINAL_SCHEDULE_VERSIONS, []);
  assert.equal(finals.length, 1);
  assert.equal(finals[0].scheduleId, generated.scheduleId);
  assert.equal(finals[0].versionNumber, 1);

  const published = storage.readJson(STORAGE_KEYS.PUBLISHED_SCHEDULE, null);
  assert.equal(published.finalScheduleId, finals[0].finalScheduleId);

  const schedules = storage.readJson(STORAGE_KEYS.GENERATED_SCHEDULES, []);
  assert.equal(schedules[0].assignments[1].room, 'Room C');
  assert.equal(schedules[0].assignments[1].timeslot, '09:30-10:00');
});

// Task: T020
test('T020: non-editor/admin role is forbidden for edit schedule', () => {
  const { controller, userModel } = setup({ role: 'EDITOR' });
  userModel.createSession({ userId: 'author-1', role: 'AUTHOR' });

  const response = controller.patch({
    body: {
      scheduleId: 'ignored',
      changes: [{ sessionId: 'slot_1', newRoomId: 'Room Z' }]
    }
  });

  assert.equal(response.statusCode, 403);
  assert.equal(response.body.error, 'forbidden');
});

// Task: T012
test('T012: conflicting room/timeslot edit is rejected and not persisted as final', () => {
  const { controller, storage, generated } = setup({ role: 'ADMIN' });

  const response = controller.patch({
    body: {
      scheduleId: generated.scheduleId,
      changes: [{ sessionId: 'slot_2', newRoomId: 'Room A', newTimeslot: '09:00-09:30' }]
    }
  });

  assert.equal(response.statusCode, 409);
  assert.equal(response.body.error, 'conflict');

  const finals = storage.readJson(STORAGE_KEYS.FINAL_SCHEDULE_VERSIONS, []);
  assert.equal(finals.length, 0);

  const editRequests = storage.readJson(STORAGE_KEYS.SCHEDULE_EDIT_REQUESTS, []);
  assert.equal(editRequests.length, 1);
  assert.equal(editRequests[0].validationStatus, 'conflict');
});

test('negative: get and patch reject unauthenticated user', () => {
  const { controller, userModel, generated } = setup({ role: 'EDITOR' });
  userModel.clearCurrentSession();

  const getResponse = controller.get({ query: { scheduleId: generated.scheduleId } });
  const patchResponse = controller.patch({
    body: {
      scheduleId: generated.scheduleId,
      changes: [{ sessionId: 'slot_1', newRoomId: 'Room D' }]
    }
  });

  assert.equal(getResponse.statusCode, 401);
  assert.equal(patchResponse.statusCode, 401);
});

test('negative: get supports request fallback sources and returns 404 for missing draft', () => {
  const { controller, generated } = setup({ role: 'ADMIN' });

  const byParams = controller.get({ params: { scheduleId: generated.scheduleId } });
  const byBody = controller.get({ body: { scheduleId: generated.scheduleId } });
  const missing = controller.get({ query: { scheduleId: 'missing-id' } });

  assert.equal(byParams.statusCode, 200);
  assert.equal(byBody.statusCode, 200);
  assert.equal(missing.statusCode, 404);
  assert.equal(missing.body.error, 'draft_schedule_not_found');
});

test('negative: invalid edit request is recorded and rejected with 400', () => {
  const { controller, storage, generated } = setup({ role: 'EDITOR' });

  const response = controller.patch({
    body: {
      scheduleId: generated.scheduleId,
      changes: []
    }
  });

  assert.equal(response.statusCode, 400);
  assert.equal(response.body.error, 'invalid_request');

  const editRequests = storage.readJson(STORAGE_KEYS.SCHEDULE_EDIT_REQUESTS, []);
  assert.equal(editRequests.length, 1);
  assert.equal(editRequests[0].validationStatus, 'invalid');
});

test('negative: save final returns 404 when draft schedule is missing', () => {
  const { controller } = setup({ role: 'EDITOR' });

  const response = controller.patch({
    body: {
      scheduleId: 'missing',
      changes: [{ sessionId: 'slot_1', newRoomId: 'Room X' }]
    }
  });

  assert.equal(response.statusCode, 404);
  assert.equal(response.body.error, 'draft_schedule_not_found');
});

test('negative: session without role is forbidden for edit schedule', () => {
  const { controller, userModel, generated } = setup({ role: 'EDITOR' });
  userModel.setCurrentSession({ sessionId: 's1', userId: 'editor-1' });

  const getResponse = controller.get({ query: { scheduleId: generated.scheduleId } });
  const patchResponse = controller.patch({
    body: { scheduleId: generated.scheduleId, changes: [{ sessionId: 'slot_1', newRoomId: 'Room Z' }] }
  });

  assert.equal(getResponse.statusCode, 403);
  assert.equal(patchResponse.statusCode, 403);
});
