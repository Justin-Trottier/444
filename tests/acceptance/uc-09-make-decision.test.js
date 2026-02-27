const test = require('node:test');
const assert = require('node:assert/strict');

const { Storage } = require('../../src/lib/storage');
const { UserModel } = require('../../src/models/user-model');
const { ManuscriptModel } = require('../../src/models/manuscript-model');
const { SubmitReviewModel } = require('../../src/models/submit-review-model');
const { MakeDecisionModel } = require('../../src/models/make-decision-model');
const { MakeDecisionService } = require('../../src/services/make-decision-service');
const { MakeDecisionController } = require('../../src/controllers/make-decision-controller');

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
function setupController({ reviewCount }) {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);
  const submitReviewModel = new SubmitReviewModel(storage);

  userModel.createUser({ userId: 'editor-1', username: 'editor@test.com', passwordHash: 'pw', role: 'EDITOR', status: 'active' });
  userModel.createSession({ userId: 'editor-1', role: 'EDITOR' });

  manuscriptModel.createSubmission({
    submissionId: 'sub-1',
    authorUserId: 'author-1',
    title: 'Decision Target',
    authors: 'Author One',
    affiliation: 'CMS',
    contactEmail: 'author1@test.com',
    abstract: 'Abstract',
    keywords: 'Keywords',
    status: 'submitted'
  });

  for (let i = 0; i < reviewCount; i += 1) {
    submitReviewModel.createReview({
      submissionId: 'sub-1',
      refereeUserId: `ref-${i + 1}`,
      comments: `Review ${i + 1}`,
      recommendation: i % 2 === 0 ? 'Accept' : 'Reject'
    });
  }

  const makeDecisionModel = new MakeDecisionModel({ manuscriptModel, submitReviewModel });
  const service = new MakeDecisionService({ makeDecisionModel });
  const controller = new MakeDecisionController({ service, userModel });

  return { controller };
}

// Task: T010
test('TC-22: editor can save final decision when all reviews are complete', () => {
  const { controller } = setupController({ reviewCount: 3 });
  const response = controller.post({
    body: {
      submissionId: 'sub-1',
      decision: 'accept'
    }
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.status, 'success');
  assert.equal(response.body.finalStatus, 'accepted');
});

// Task: T019
test('TC-23: final decision is blocked when reviews are incomplete', () => {
  const { controller } = setupController({ reviewCount: 2 });
  const response = controller.post({
    body: {
      submissionId: 'sub-1',
      decision: 'reject'
    }
  });

  assert.equal(response.statusCode, 409);
  assert.equal(response.body.error, 'reviews_incomplete');
});
