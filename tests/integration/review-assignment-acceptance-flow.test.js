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

test('negative: unauthorized and non-referee sessions are rejected', () => {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);

  userModel.createUser({ userId: 'author-1', username: 'author', passwordHash: 'pw', role: 'AUTHOR', status: 'active' });
  userModel.createSession({ userId: 'author-1', role: 'AUTHOR' });

  const controller = new ReviewAssignmentController({
    userModel,
    service: new ReviewAssignmentService({ manuscriptModel, userModel })
  });

  const forbiddenGet = controller.get();
  const forbiddenPost = controller.post({ body: { submissionId: 'sub-1', decision: 'accepted' } });
  assert.equal(forbiddenGet.statusCode, 403);
  assert.equal(forbiddenPost.statusCode, 403);

  userModel.clearCurrentSession();
  const unauthorized = controller.get();
  assert.equal(unauthorized.statusCode, 401);
});

test('negative: service maps invalid decision, missing manuscript and already-responded assignment', () => {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);
  userModel.createUser({ userId: 'ref-1', username: 'ref1@test.com', passwordHash: 'pw', role: 'REFEREE', status: 'active' });
  userModel.createSession({ userId: 'ref-1', role: 'REFEREE' });

  manuscriptModel.createSubmission({
    submissionId: 'sub-1',
    authorUserId: 'author-1',
    title: 'Paper',
    authors: 'Author',
    affiliation: 'CMS',
    contactEmail: 'author@test.com',
    abstract: 'Abstract',
    keywords: 'KW',
    status: 'submitted',
    refereeId: 'ref-1',
    assignmentStatus: 'accepted'
  });

  const controller = new ReviewAssignmentController({
    userModel,
    service: new ReviewAssignmentService({ manuscriptModel, userModel })
  });

  const invalidDecision = controller.post({ body: { submissionId: 'sub-1', decision: 'maybe' } });
  const missing = controller.post({ body: { submissionId: 'missing', decision: 'accepted' } });
  const notPending = controller.post({ body: { submissionId: 'sub-1', decision: 'accepted' } });

  assert.equal(invalidDecision.statusCode, 422);
  assert.equal(missing.statusCode, 404);
  assert.equal(notPending.statusCode, 409);
});

test('negative: get returns pending assignments for referee session', () => {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);
  userModel.createUser({ userId: 'ref-1', username: 'ref1@test.com', passwordHash: 'pw', role: 'REFEREE', status: 'active' });
  userModel.createSession({ userId: 'ref-1', role: 'REFEREE' });

  manuscriptModel.createSubmission({
    submissionId: 'sub-1',
    authorUserId: 'author-1',
    title: 'Pending Paper',
    authors: 'Author',
    affiliation: 'CMS',
    contactEmail: 'author@test.com',
    abstract: 'Abstract',
    keywords: 'KW',
    status: 'submitted',
    refereeId: 'ref-1',
    assignmentStatus: 'assigned'
  });

  const controller = new ReviewAssignmentController({
    userModel,
    service: new ReviewAssignmentService({ manuscriptModel, userModel })
  });

  const response = controller.get();
  assert.equal(response.statusCode, 200);
  assert.equal(response.body.assignments.length, 1);
});

test('negative: referee session with missing role is forbidden', () => {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);
  userModel.setCurrentSession({ sessionId: 's1', userId: 'ref-1' });

  const controller = new ReviewAssignmentController({
    userModel,
    service: new ReviewAssignmentService({ manuscriptModel, userModel })
  });

  assert.equal(controller.get().statusCode, 403);
});
