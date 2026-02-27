const test = require('node:test');
const assert = require('node:assert/strict');

const { Storage, STORAGE_KEYS } = require('../../src/lib/storage');
const { UserModel } = require('../../src/models/user-model');
const { ManuscriptModel } = require('../../src/models/manuscript-model');
const { ManuscriptService } = require('../../src/services/manuscript-service');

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

function createValidPayload() {
  return {
    title: 'AI in Healthcare',
    authors: 'Sarah, Mike',
    affiliation: 'CMS University',
    contactEmail: 'author@example.com',
    abstract: 'A valid abstract.',
    keywords: 'AI, Medicine',
    file: {
      name: 'paper.pdf',
      type: 'application/pdf',
      size: 2 * 1024 * 1024
    }
  };
}

test('T011: persists submission when user session exists', () => {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  userModel.createUser({
    userId: 'user-1',
    username: 'author',
    passwordHash: 'pass',
    role: 'author',
    status: 'active'
  });
  userModel.createSession({ userId: 'user-1', role: 'author' });

  const service = new ManuscriptService({
    userModel,
    manuscriptModel: new ManuscriptModel(storage)
  });

  const result = service.submit(createValidPayload());
  assert.equal(result.statusCode, 201);
  assert.equal(result.body.status, 'success');

  const manuscripts = storage.readJson(STORAGE_KEYS.MANUSCRIPTS, []);
  assert.equal(manuscripts.length, 1);
  assert.equal(manuscripts[0].authorUserId, 'user-1');
});

test('T022: rejects when no logged-in session exists', () => {
  const storage = createStorage();
  const service = new ManuscriptService({
    userModel: new UserModel(storage),
    manuscriptModel: new ManuscriptModel(storage)
  });

  const result = service.submit(createValidPayload());
  assert.equal(result.statusCode, 401);
  assert.equal(result.body.error, 'unauthorized');
});
