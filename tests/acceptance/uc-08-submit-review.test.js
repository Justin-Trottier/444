const test = require('node:test');
const assert = require('node:assert/strict');

const { Storage } = require('../../src/lib/storage');
const { UserModel } = require('../../src/models/user-model');
const { ManuscriptModel } = require('../../src/models/manuscript-model');
const { SubmitReviewModel } = require('../../src/models/submit-review-model');
const { SubmitReviewService } = require('../../src/services/submit-review-service');
const { SubmitReviewController } = require('../../src/controllers/submit-review-controller');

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
function setupSubmitReviewController() {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);
  const submitReviewModel = new SubmitReviewModel(storage);

  userModel.createUser({ userId: 'editor-1', username: 'editor@test.com', passwordHash: 'pw', role: 'EDITOR', status: 'active' });
  userModel.createUser({ userId: 'ref-1', username: 'ref1@test.com', passwordHash: 'pw', role: 'REFEREE', status: 'active' });
  userModel.createUser({ userId: 'ref-2', username: 'ref2@test.com', passwordHash: 'pw', role: 'REFEREE', status: 'active' });
  userModel.createSession({ userId: 'ref-1', role: 'REFEREE' });

  manuscriptModel.createSubmission({
    submissionId: 'sub-1',
    authorUserId: 'author-1',
    title: 'Accepted Assignment',
    authors: 'Author One',
    affiliation: 'CMS',
    contactEmail: 'author1@test.com',
    abstract: 'Abstract',
    keywords: 'Keywords',
    status: 'submitted',
    refereeId: 'ref-1',
    assignmentStatus: 'accepted'
  });

  manuscriptModel.createSubmission({
    submissionId: 'sub-2',
    authorUserId: 'author-2',
    title: 'Not Accepted Assignment',
    authors: 'Author Two',
    affiliation: 'CMS',
    contactEmail: 'author2@test.com',
    abstract: 'Abstract',
    keywords: 'Keywords',
    status: 'submitted',
    refereeId: 'ref-2',
    assignmentStatus: 'assigned'
  });

  const service = new SubmitReviewService({ submitReviewModel });
  const controller = new SubmitReviewController({ service, userModel, manuscriptModel });

  return { controller };
}

// Task: T010
test('TC-20: referee submits completed review for accepted assignment', () => {
  const { controller } = setupSubmitReviewController();
  const response = controller.post({
    body: {
      submissionId: 'sub-1',
      comments: 'Excellent contribution with strong empirical evidence and clear writing.',
      recommendation: 'Accept'
    }
  });

  assert.equal(response.statusCode, 201);
  assert.equal(response.body.status, 'success');
  assert.equal(response.body.recommendation, 'Accept');
  assert.equal(response.body.editorDeliveryStatus, 'visible');
});

// Task: T019
test('TC-21: submission with blank comments is blocked', () => {
  const { controller } = setupSubmitReviewController();
  const response = controller.post({
    body: {
      submissionId: 'sub-1',
      comments: '   ',
      recommendation: 'Revise'
    }
  });

  assert.equal(response.statusCode, 422);
  assert.equal(response.body.error, 'validation_error');
  assert.equal(response.body.message, 'All fields are required.');
});
