const test = require('node:test');
const assert = require('node:assert/strict');

const { Storage, STORAGE_KEYS } = require('../../src/lib/storage');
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

// Task: T011
function setup({ sessionRole = 'EDITOR', reviewCount = 3 } = {}) {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);
  const submitReviewModel = new SubmitReviewModel(storage);

  userModel.createUser({ userId: 'editor-1', username: 'editor@test.com', passwordHash: 'pw', role: 'EDITOR', status: 'active' });
  userModel.createUser({ userId: 'author-1', username: 'author@test.com', passwordHash: 'pw', role: 'AUTHOR', status: 'active' });
  userModel.createSession({ userId: 'editor-1', role: sessionRole });

  manuscriptModel.createSubmission({
    submissionId: 'sub-1',
    authorUserId: 'author-1',
    title: 'Paper One',
    authors: 'Author One',
    affiliation: 'CMS',
    contactEmail: 'author@test.com',
    abstract: 'Abstract',
    keywords: 'AI',
    status: 'submitted'
  });

  for (let i = 0; i < reviewCount; i += 1) {
    submitReviewModel.createReview({
      submissionId: 'sub-1',
      refereeUserId: `ref-${i + 1}`,
      comments: `Detailed review ${i + 1}`,
      recommendation: i === 2 ? 'Reject' : 'Accept'
    });
  }

  const model = new MakeDecisionModel({ manuscriptModel, submitReviewModel });
  const service = new MakeDecisionService({ makeDecisionModel: model });
  const controller = new MakeDecisionController({ service, userModel });

  return { controller, storage };
}

// Task: T011
test('T011: editor fetches manuscript with associated cms_reviews entries', () => {
  const { controller } = setup({ reviewCount: 3 });
  const response = controller.get({ query: { submissionId: 'sub-1' } });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.manuscript.submissionId, 'sub-1');
  assert.equal(response.body.reviews.length, 3);
  assert.equal(response.body.reviewCompletion.isDecisionReady, true);
});

// Task: T011
test('T011: successful decision transitions manuscript main status', () => {
  const { controller, storage } = setup({ reviewCount: 3 });
  const response = controller.post({
    body: {
      submissionId: 'sub-1',
      decision: 'reject'
    }
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.finalStatus, 'rejected');

  const manuscripts = storage.readJson(STORAGE_KEYS.MANUSCRIPTS, []);
  assert.equal(manuscripts[0].status, 'rejected');
  assert.equal(manuscripts[0].decisionByEditorId, 'editor-1');
  assert.ok(manuscripts[0].decidedAt);
});

// Task: T020
test('T020: non-editor role is strictly forbidden for make-decision', () => {
  const { controller } = setup({ sessionRole: 'AUTHOR', reviewCount: 3 });
  const getResponse = controller.get({ query: { submissionId: 'sub-1' } });
  const postResponse = controller.post({
    body: {
      submissionId: 'sub-1',
      decision: 'accept'
    }
  });

  assert.equal(getResponse.statusCode, 403);
  assert.equal(getResponse.body.error, 'forbidden');
  assert.equal(postResponse.statusCode, 403);
  assert.equal(postResponse.body.error, 'forbidden');
});

// Task: T028
test('T028: duplicate decision submission is rejected', () => {
  const { controller } = setup({ reviewCount: 3 });
  const first = controller.post({ body: { submissionId: 'sub-1', decision: 'accept' } });
  const second = controller.post({ body: { submissionId: 'sub-1', decision: 'reject' } });

  assert.equal(first.statusCode, 200);
  assert.equal(second.statusCode, 409);
  assert.equal(second.body.error, 'decision_already_finalized');
});
