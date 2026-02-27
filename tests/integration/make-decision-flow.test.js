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

test('negative: unauthenticated user is rejected for get and post', () => {
  const { controller } = setup({ reviewCount: 3 });
  controller.userModel.clearCurrentSession();

  const getResponse = controller.get({ query: { submissionId: 'sub-1' } });
  const postResponse = controller.post({ body: { submissionId: 'sub-1', decision: 'accept' } });

  assert.equal(getResponse.statusCode, 401);
  assert.equal(postResponse.statusCode, 401);
});

test('negative: missing manuscript and incomplete reviews return mapped errors', () => {
  const { controller } = setup({ reviewCount: 2 });
  const missing = controller.get({ query: { submissionId: 'missing' } });
  const incomplete = controller.post({ body: { submissionId: 'sub-1', decision: 'accept' } });

  assert.equal(missing.statusCode, 404);
  assert.equal(missing.body.error, 'manuscript_not_found');
  assert.equal(incomplete.statusCode, 409);
  assert.equal(incomplete.body.error, 'reviews_incomplete');
});

test('negative: invalid decision and non-decidable status are rejected', () => {
  const { controller, storage } = setup({ reviewCount: 3 });

  const invalidDecision = controller.post({ body: { submissionId: 'sub-1', decision: 'maybe' } });
  assert.equal(invalidDecision.statusCode, 422);
  assert.equal(invalidDecision.body.error, 'invalid_decision');

  const manuscripts = storage.readJson(STORAGE_KEYS.MANUSCRIPTS, []);
  manuscripts[0].status = 'draft';
  storage.writeJson(STORAGE_KEYS.MANUSCRIPTS, manuscripts);

  const notDecidable = controller.post({ body: { submissionId: 'sub-1', decision: 'accept' } });
  assert.equal(notDecidable.statusCode, 409);
  assert.equal(notDecidable.body.error, 'manuscript_not_decidable');
});

test('negative: submit decision returns 404 when manuscript does not exist', () => {
  const { controller } = setup({ reviewCount: 3 });
  const response = controller.post({
    body: {
      submissionId: 'missing-submission',
      decision: 'accept'
    }
  });

  assert.equal(response.statusCode, 404);
  assert.equal(response.body.error, 'manuscript_not_found');
});

test('controller: get reads submissionId from params then query then body', () => {
  const calls = [];
  const controller = new MakeDecisionController({
    userModel: { getCurrentSession: () => ({ userId: 'editor-1', role: 'EDITOR' }) },
    service: {
      getDecisionContext({ submissionId }) {
        calls.push(submissionId);
        return { statusCode: 200, body: { submissionId } };
      },
      submitDecision() {
        return { statusCode: 200, body: {} };
      }
    }
  });

  controller.get({ params: { submissionId: 'from-params' }, query: { submissionId: 'from-query' }, body: { submissionId: 'from-body' } });
  controller.get({ query: { submissionId: 'from-query' }, body: { submissionId: 'from-body' } });
  controller.get({ body: { submissionId: 'from-body' } });

  assert.deepEqual(calls, ['from-params', 'from-query', 'from-body']);
});

test('controller: unauthorized short-circuit works when session object already has statusCode', () => {
  const response = new MakeDecisionController({
    userModel: { getCurrentSession: () => ({ statusCode: 499, body: { error: 'proxy' } }) },
    service: {
      getDecisionContext() {
        throw new Error('service should not be called');
      },
      submitDecision() {
        throw new Error('service should not be called');
      }
    }
  }).get();

  assert.equal(response.statusCode, 403);
  assert.equal(response.body.error, 'forbidden');
});

test('model: findManuscriptWithReviews returns null when manuscript is absent', () => {
  const storage = createStorage();
  const model = new MakeDecisionModel({
    manuscriptModel: new ManuscriptModel(storage),
    submitReviewModel: new SubmitReviewModel(storage)
  });

  assert.equal(model.findManuscriptWithReviews('missing'), null);
});

test('negative: session without role is forbidden for make decision', () => {
  const { controller } = setup({ reviewCount: 3 });
  controller.userModel.setCurrentSession({ sessionId: 's1', userId: 'editor-1' });

  assert.equal(controller.get({ query: { submissionId: 'sub-1' } }).statusCode, 403);
  assert.equal(controller.post({ body: { submissionId: 'sub-1', decision: 'accept' } }).statusCode, 403);
});
