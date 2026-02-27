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

// Task: T010
function setupController() {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const scheduleModel = new ScheduleModel(storage);
  const service = new EditScheduleService({ scheduleModel });
  const controller = new EditScheduleController({ service, userModel });

  userModel.createUser({ userId: 'editor-1', username: 'editor@test.com', passwordHash: 'pw', role: 'EDITOR', status: 'active' });
  userModel.createSession({ userId: 'editor-1', role: 'EDITOR' });

  const generated = scheduleModel.saveGeneratedSchedule({
    requestId: 'req-1',
    conferenceId: 'conf-2026',
    assignments: [
      {
        scheduleItemId: 'slot_1',
        submissionId: 'sub-1',
        title: 'Keynote A',
        authors: 'Speaker A',
        room: 'Room 101',
        timeslot: '09:00-09:30'
      },
      {
        scheduleItemId: 'slot_2',
        submissionId: 'sub-2',
        title: 'Keynote B',
        authors: 'Speaker B',
        room: 'Room 101',
        timeslot: '09:30-10:00'
      }
    ],
    htmlContent: '<table></table>'
  });

  return { controller, storage, generated };
}

// Task: T010
test('TC-26: editor can edit draft schedule and publish final version', () => {
  const { controller, storage, generated } = setupController();
  const response = controller.patch({
    body: {
      scheduleId: generated.scheduleId,
      changes: [
        { sessionId: 'slot_2', newRoomId: 'Room 102', newTimeslot: '09:30-10:00' }
      ]
    }
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.status, 'success');

  const finals = storage.readJson(STORAGE_KEYS.FINAL_SCHEDULE_VERSIONS, []);
  assert.equal(finals.length, 1);
  assert.equal(finals[0].isPublished, true);

  const published = storage.readJson(STORAGE_KEYS.PUBLISHED_SCHEDULE, null);
  assert.equal(published.scheduleId, generated.scheduleId);
});

// Task: T019
test('TC-26b: editor cannot save final schedule when room conflicts exist', () => {
  const { controller, storage, generated } = setupController();
  const response = controller.patch({
    body: {
      scheduleId: generated.scheduleId,
      changes: [
        { sessionId: 'slot_2', newRoomId: 'Room 101', newTimeslot: '09:00-09:30' }
      ]
    }
  });

  assert.equal(response.statusCode, 409);
  assert.equal(response.body.error, 'conflict');

  const finals = storage.readJson(STORAGE_KEYS.FINAL_SCHEDULE_VERSIONS, []);
  assert.equal(finals.length, 0);
});
