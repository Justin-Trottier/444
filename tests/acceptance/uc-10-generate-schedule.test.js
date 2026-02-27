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

// Task: T010
function setupController({ acceptedCount = 2 } = {}) {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);
  const scheduleModel = new ScheduleModel(storage);
  const service = new GenerateScheduleService({ scheduleModel });
  const controller = new GenerateScheduleController({ service, userModel });

  userModel.createUser({ userId: 'editor-1', username: 'editor@test.com', passwordHash: 'pw', role: 'EDITOR', status: 'active' });
  userModel.createSession({ userId: 'editor-1', role: 'EDITOR' });

  for (let i = 0; i < acceptedCount; i += 1) {
    manuscriptModel.createSubmission({
      submissionId: `sub-${i + 1}`,
      authorUserId: `author-${i + 1}`,
      title: `Accepted Paper ${i + 1}`,
      authors: `Author ${i + 1}`,
      affiliation: 'CMS',
      contactEmail: `author${i + 1}@test.com`,
      abstract: 'Abstract',
      keywords: 'AI',
      status: 'accepted'
    });
  }

  return { controller, storage };
}

// Task: T010
test('TC-24: successful schedule generation renders HTML and records author notifications', () => {
  const { controller, storage } = setupController({ acceptedCount: 2 });
  const response = controller.post({ body: { conferenceId: 'conf-2026' } });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.status, 'success');
  assert.ok(response.body.htmlSchedule.includes('<table>'));
  assert.equal(response.body.notificationCount, 2);

  const dispatches = storage.readJson(STORAGE_KEYS.SCHEDULE_DISPATCHES, []);
  assert.equal(dispatches.length, 2);
  assert.ok(dispatches.every((entry) => entry.deliveryStatus === 'sent'));
});

// Task: T019
test('TC-25: generation is blocked as empty when no accepted papers exist and no notifications are sent', () => {
  const { controller, storage } = setupController({ acceptedCount: 0 });
  const response = controller.post({ body: { conferenceId: 'conf-2026' } });

  assert.equal(response.statusCode, 204);
  assert.equal(response.body.status, 'empty');

  const dispatches = storage.readJson(STORAGE_KEYS.SCHEDULE_DISPATCHES, []);
  assert.equal(dispatches.length, 0);
});
