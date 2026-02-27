const test = require('node:test');
const assert = require('node:assert/strict');

const { Storage } = require('../../src/lib/storage');
const { UserModel } = require('../../src/models/user-model');
const { ManuscriptModel } = require('../../src/models/manuscript-model');
const { ManuscriptService } = require('../../src/services/manuscript-service');
const { ManuscriptController } = require('../../src/controllers/manuscript-controller');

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

function createController() {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  userModel.createUser({
    userId: 'author-1',
    username: 'author',
    passwordHash: 'secret',
    role: 'author',
    status: 'active'
  });
  userModel.createSession({ userId: 'author-1', role: 'author' });

  const service = new ManuscriptService({
    userModel,
    manuscriptModel: new ManuscriptModel(storage)
  });

  return new ManuscriptController(service);
}

test('TC-14: save valid draft with partial fields', () => {
  const controller = createController();
  const response = controller.postDraft({
    body: {
      title: 'Draft Paper',
      authors: 'Sarah, Mike',
      abstract: ''
    }
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.status, 'success');
  assert.equal(response.body.message, 'Draft saved.');
});

test('TC-15: block draft save when email format is invalid', () => {
  const controller = createController();
  const response = controller.postDraft({
    body: {
      title: 'Draft Paper',
      contactEmail: 'author_at_gmail'
    }
  });

  assert.equal(response.statusCode, 422);
  assert.equal(response.body.error, 'validation_error');
  assert.equal(response.body.message, 'Invalid email address.');
});
