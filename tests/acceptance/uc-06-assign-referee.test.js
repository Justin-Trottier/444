const test = require('node:test');
const assert = require('node:assert/strict');

const { Storage } = require('../../src/lib/storage');
const { UserModel } = require('../../src/models/user-model');
const { ManuscriptModel } = require('../../src/models/manuscript-model');
const { AssignRefereeService } = require('../../src/services/assign-referee-service');
const { AssignRefereeController } = require('../../src/controllers/assign-referee-controller');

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

function createControllerWithEditorSession() {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);

  userModel.createUser({ userId: 'editor-1', username: 'editor', passwordHash: 'pw', role: 'EDITOR', status: 'active' });
  userModel.createUser({ userId: 'ref-1', username: 'reviewerA@test.com', passwordHash: 'pw', role: 'REFEREE', status: 'active' });
  userModel.createSession({ userId: 'editor-1', role: 'EDITOR' });

  manuscriptModel.createSubmission({
    submissionId: 'sub-1',
    authorUserId: 'author-1',
    title: 'Submitted Paper',
    authors: 'Alice',
    affiliation: 'CMS',
    contactEmail: 'alice@example.com',
    abstract: 'Abstract',
    keywords: 'AI',
    status: 'submitted'
  });

  const service = new AssignRefereeService({ manuscriptModel, userModel });
  return new AssignRefereeController({ service, userModel });
}

test('TC-16: successful referee assignment for submitted manuscript', () => {
  const controller = createControllerWithEditorSession();
  const response = controller.post({
    body: {
      submissionId: 'sub-1',
      refereeId: 'ref-1'
    }
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.status, 'success');
  assert.equal(response.body.refereeId, 'ref-1');
});

test('TC-17: assignment blocked when manuscript is not submitted', () => {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);

  userModel.createUser({ userId: 'editor-1', username: 'editor', passwordHash: 'pw', role: 'EDITOR', status: 'active' });
  userModel.createUser({ userId: 'ref-1', username: 'busy@test.com', passwordHash: 'pw', role: 'REFEREE', status: 'active' });
  userModel.createSession({ userId: 'editor-1', role: 'EDITOR' });

  manuscriptModel.createSubmission({
    submissionId: 'draft-1',
    authorUserId: 'author-1',
    title: 'Draft Paper',
    authors: 'Alice',
    affiliation: 'CMS',
    contactEmail: 'alice@example.com',
    abstract: 'Abstract',
    keywords: 'AI',
    status: 'draft'
  });

  const service = new AssignRefereeService({ manuscriptModel, userModel });
  const controller = new AssignRefereeController({ service, userModel });

  const response = controller.post({
    body: {
      submissionId: 'draft-1',
      refereeId: 'ref-1'
    }
  });

  assert.equal(response.statusCode, 409);
  assert.equal(response.body.error, 'manuscript_not_submitted');
});
