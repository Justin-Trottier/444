const test = require('node:test');
const assert = require('node:assert/strict');

const { Storage, STORAGE_KEYS } = require('../../src/lib/storage');
const { UserModel } = require('../../src/models/user-model');
const { ManuscriptModel } = require('../../src/models/manuscript-model');
const { ReviewAssignmentService } = require('../../src/services/review-assignment-service');
const { ReviewAssignmentController } = require('../../src/controllers/review-assignment-controller');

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
test('T011: accept and decline decisions persist to manuscript records in localStorage', () => {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);

  userModel.createUser({ userId: 'ref-1', username: 'ref1@test.com', passwordHash: 'pw', role: 'REFEREE', status: 'active' });
  userModel.createUser({ userId: 'ref-2', username: 'ref2@test.com', passwordHash: 'pw', role: 'REFEREE', status: 'active' });
  userModel.createSession({ userId: 'ref-1', role: 'REFEREE' });

  manuscriptModel.createSubmission({
    submissionId: 'sub-1',
    authorUserId: 'author-1',
    title: 'Paper One',
    authors: 'Author',
    affiliation: 'CMS',
    contactEmail: 'a@test.com',
    abstract: 'Abstract',
    keywords: 'Keywords',
    status: 'submitted'
  });

  manuscriptModel.createSubmission({
    submissionId: 'sub-2',
    authorUserId: 'author-2',
    title: 'Paper Two',
    authors: 'Author',
    affiliation: 'CMS',
    contactEmail: 'b@test.com',
    abstract: 'Abstract',
    keywords: 'Keywords',
    status: 'submitted'
  });

  manuscriptModel.assignReferee('sub-1', 'ref-1');
  manuscriptModel.assignReferee('sub-2', 'ref-2');

  const controller = new ReviewAssignmentController({
    userModel,
    service: new ReviewAssignmentService({ manuscriptModel, userModel })
  });

  const acceptResponse = controller.post({
    body: {
      submissionId: 'sub-1',
      decision: 'accepted'
    }
  });

  assert.equal(acceptResponse.statusCode, 200);

  const deniedResponse = controller.post({
    body: {
      submissionId: 'sub-2',
      decision: 'declined'
    }
  });

  assert.equal(deniedResponse.statusCode, 403);

  const manuscripts = storage.readJson(STORAGE_KEYS.MANUSCRIPTS, []);
  const first = manuscripts.find((entry) => entry.submissionId === 'sub-1');
  const second = manuscripts.find((entry) => entry.submissionId === 'sub-2');

  assert.equal(first.assignmentStatus, 'accepted');
  assert.ok(first.assignmentRespondedAt);
  assert.equal(second.assignmentStatus, 'assigned');
});
