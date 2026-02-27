const test = require('node:test');
const assert = require('node:assert/strict');

const { Storage } = require('../../src/lib/storage');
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

// Task: T010
function setupRefereeController() {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);

  userModel.createUser({ userId: 'editor-1', username: 'editor', passwordHash: 'pw', role: 'EDITOR', status: 'active' });
  userModel.createUser({ userId: 'ref-1', username: 'ref1@test.com', passwordHash: 'pw', role: 'REFEREE', status: 'active' });
  userModel.createUser({ userId: 'ref-2', username: 'ref2@test.com', passwordHash: 'pw', role: 'REFEREE', status: 'active' });

  manuscriptModel.createSubmission({
    submissionId: 'sub-1',
    authorUserId: 'author-1',
    title: 'Assigned To Ref-1',
    authors: 'Author A',
    affiliation: 'CMS',
    contactEmail: 'a@test.com',
    abstract: 'A',
    keywords: 'A',
    status: 'submitted'
  });

  manuscriptModel.createSubmission({
    submissionId: 'sub-2',
    authorUserId: 'author-2',
    title: 'Assigned To Ref-2',
    authors: 'Author B',
    affiliation: 'CMS',
    contactEmail: 'b@test.com',
    abstract: 'B',
    keywords: 'B',
    status: 'submitted'
  });

  manuscriptModel.assignReferee('sub-1', 'ref-1');
  manuscriptModel.assignReferee('sub-2', 'ref-2');

  userModel.createSession({ userId: 'ref-1', role: 'REFEREE' });

  const service = new ReviewAssignmentService({ manuscriptModel, userModel });
  const controller = new ReviewAssignmentController({ service, userModel });

  return { controller, userModel };
}

// Task: T010
test('TC-18: referee accepts assigned manuscript', () => {
  const { controller } = setupRefereeController();

  const listResponse = controller.get();
  assert.equal(listResponse.statusCode, 200);
  assert.equal(listResponse.body.assignments.length, 1);
  assert.equal(listResponse.body.assignments[0].submissionId, 'sub-1');

  const acceptResponse = controller.post({
    body: {
      submissionId: 'sub-1',
      decision: 'accepted'
    }
  });

  assert.equal(acceptResponse.statusCode, 200);
  assert.equal(acceptResponse.body.assignmentStatus, 'accepted');
});

// Task: T019
test('TC-19: non-referee cannot access acceptance flow', () => {
  const { controller, userModel } = setupRefereeController();
  userModel.createSession({ userId: 'editor-1', role: 'EDITOR' });

  const response = controller.get();
  assert.equal(response.statusCode, 403);
  assert.equal(response.body.error, 'forbidden');
});
