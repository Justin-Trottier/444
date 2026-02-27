const test = require('node:test');
const assert = require('node:assert/strict');

const { Storage, STORAGE_KEYS } = require('../../src/lib/storage');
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

// Task: T011
test('T011: successful review submission persists and is editor-visible', () => {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);
  const submitReviewModel = new SubmitReviewModel(storage);

  userModel.createUser({ userId: 'ref-1', username: 'ref1@test.com', passwordHash: 'pw', role: 'REFEREE', status: 'active' });
  userModel.createSession({ userId: 'ref-1', role: 'REFEREE' });

  manuscriptModel.createSubmission({
    submissionId: 'sub-1',
    authorUserId: 'author-1',
    title: 'Paper One',
    authors: 'Author',
    affiliation: 'CMS',
    contactEmail: 'author@test.com',
    abstract: 'Abstract',
    keywords: 'Keywords',
    status: 'submitted',
    refereeId: 'ref-1',
    assignmentStatus: 'accepted'
  });

  const controller = new SubmitReviewController({
    userModel,
    manuscriptModel,
    service: new SubmitReviewService({ submitReviewModel })
  });

  const response = controller.post({
    body: {
      submissionId: 'sub-1',
      comments: 'Strong contribution with clear experiments and limitations discussed.',
      recommendation: 'Accept'
    }
  });

  assert.equal(response.statusCode, 201);
  assert.equal(response.body.status, 'success');
  assert.equal(response.body.editorDeliveryStatus, 'visible');

  const reviews = storage.readJson(STORAGE_KEYS.REVIEWS, []);
  assert.equal(reviews.length, 1);
  assert.equal(reviews[0].submissionId, 'sub-1');
  assert.equal(reviews[0].recommendation, 'Accept');
});

// Task: T020
test('T020: validation blocks blank comment submission', () => {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);
  const submitReviewModel = new SubmitReviewModel(storage);

  userModel.createUser({ userId: 'ref-1', username: 'ref1@test.com', passwordHash: 'pw', role: 'REFEREE', status: 'active' });
  userModel.createSession({ userId: 'ref-1', role: 'REFEREE' });

  manuscriptModel.createSubmission({
    submissionId: 'sub-2',
    authorUserId: 'author-2',
    title: 'Paper Two',
    authors: 'Author',
    affiliation: 'CMS',
    contactEmail: 'author2@test.com',
    abstract: 'Abstract',
    keywords: 'Keywords',
    status: 'submitted',
    refereeId: 'ref-1',
    assignmentStatus: 'accepted'
  });

  const controller = new SubmitReviewController({
    userModel,
    manuscriptModel,
    service: new SubmitReviewService({ submitReviewModel })
  });

  const response = controller.post({
    body: {
      submissionId: 'sub-2',
      comments: '   ',
      recommendation: 'Revise'
    }
  });

  assert.equal(response.statusCode, 422);
  assert.equal(response.body.error, 'validation_error');
  assert.equal(response.body.message, 'All fields are required.');
  assert.deepEqual(storage.readJson(STORAGE_KEYS.REVIEWS, []), []);
});

// Task: T011
test('T011: controller enforces accepted assignment ownership before submission', () => {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);
  const submitReviewModel = new SubmitReviewModel(storage);

  userModel.createUser({ userId: 'ref-1', username: 'ref1@test.com', passwordHash: 'pw', role: 'REFEREE', status: 'active' });
  userModel.createSession({ userId: 'ref-1', role: 'REFEREE' });

  manuscriptModel.createSubmission({
    submissionId: 'sub-owned-not-accepted',
    authorUserId: 'author-1',
    title: 'Owned but not accepted',
    authors: 'Author',
    affiliation: 'CMS',
    contactEmail: 'a@test.com',
    abstract: 'Abstract',
    keywords: 'Keywords',
    status: 'submitted',
    refereeId: 'ref-1',
    assignmentStatus: 'assigned'
  });

  manuscriptModel.createSubmission({
    submissionId: 'sub-not-owned',
    authorUserId: 'author-2',
    title: 'Not owned',
    authors: 'Author',
    affiliation: 'CMS',
    contactEmail: 'b@test.com',
    abstract: 'Abstract',
    keywords: 'Keywords',
    status: 'submitted',
    refereeId: 'ref-2',
    assignmentStatus: 'accepted'
  });

  const controller = new SubmitReviewController({
    userModel,
    manuscriptModel,
    service: new SubmitReviewService({ submitReviewModel })
  });

  const notAcceptedResponse = controller.post({
    body: {
      submissionId: 'sub-owned-not-accepted',
      comments: 'Strong technical work but requires additional baseline comparisons.',
      recommendation: 'Revise'
    }
  });

  const notOwnedResponse = controller.post({
    body: {
      submissionId: 'sub-not-owned',
      comments: 'This should never be accepted because ownership does not match.',
      recommendation: 'Reject'
    }
  });

  assert.equal(notAcceptedResponse.statusCode, 409);
  assert.equal(notAcceptedResponse.body.error, 'assignment_not_accepted');
  assert.equal(notOwnedResponse.statusCode, 403);
  assert.equal(notOwnedResponse.body.error, 'assignment_not_owned');
});

// Task: T028
test('T028: duplicate review submissions are rejected', () => {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);
  const submitReviewModel = new SubmitReviewModel(storage);

  userModel.createUser({ userId: 'ref-1', username: 'ref1@test.com', passwordHash: 'pw', role: 'REFEREE', status: 'active' });
  userModel.createSession({ userId: 'ref-1', role: 'REFEREE' });

  manuscriptModel.createSubmission({
    submissionId: 'sub-3',
    authorUserId: 'author-3',
    title: 'Paper Three',
    authors: 'Author',
    affiliation: 'CMS',
    contactEmail: 'author3@test.com',
    abstract: 'Abstract',
    keywords: 'Keywords',
    status: 'submitted',
    refereeId: 'ref-1',
    assignmentStatus: 'accepted'
  });

  const controller = new SubmitReviewController({
    userModel,
    manuscriptModel,
    service: new SubmitReviewService({ submitReviewModel })
  });

  const firstResponse = controller.post({
    body: {
      submissionId: 'sub-3',
      comments: 'Good work overall with minor revisions requested for clarity.',
      recommendation: 'Revise'
    }
  });

  const secondResponse = controller.post({
    body: {
      submissionId: 'sub-3',
      comments: 'Second submission should fail due to duplicate policy.',
      recommendation: 'Reject'
    }
  });

  assert.equal(firstResponse.statusCode, 201);
  assert.equal(secondResponse.statusCode, 409);
  assert.equal(secondResponse.body.error, 'duplicate_submission');
});
