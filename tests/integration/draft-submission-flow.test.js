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

test('T011: saves valid partial draft for active session user', () => {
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

  const result = service.saveDraft({
    title: 'Draft Title',
    authors: 'Jane Doe'
  });

  assert.equal(result.statusCode, 200);
  const manuscripts = storage.readJson(STORAGE_KEYS.MANUSCRIPTS, []);
  assert.equal(manuscripts.length, 1);
  assert.equal(manuscripts[0].status, 'draft');
  assert.equal(manuscripts[0].authorUserId, 'author-1');
  assert.equal(manuscripts[0].title, 'Draft Title');
});

test('T020: blocks draft save when entered field is invalid', () => {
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

  const result = service.saveDraft({
    title: 'Draft Title',
    contactEmail: 'author_at_gmail'
  });

  assert.equal(result.statusCode, 422);
  assert.equal(result.body.error, 'validation_error');
  assert.equal(result.body.message, 'Invalid email address.');
});

test('T028: updates existing draft for same active author', () => {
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

  const first = service.saveDraft({ title: 'First Draft Title' });
  const second = service.saveDraft({ title: 'Updated Draft Title' });

  assert.equal(first.statusCode, 200);
  assert.equal(second.statusCode, 200);
  assert.equal(first.body.submissionId, second.body.submissionId);

  const manuscripts = storage.readJson(STORAGE_KEYS.MANUSCRIPTS, []);
  assert.equal(manuscripts.length, 1);
  assert.equal(manuscripts[0].title, 'Updated Draft Title');
});

test('negative: draft save is unauthorized without active session', () => {
  const storage = createStorage();
  const service = new ManuscriptService({
    userModel: new UserModel(storage),
    manuscriptModel: new ManuscriptModel(storage)
  });

  const result = service.saveDraft({ title: 'Draft Title' });
  assert.equal(result.statusCode, 401);
  assert.equal(result.body.error, 'unauthorized');
});

test('negative: valid draft with file persists file metadata', () => {
  const storage = createStorage();
  const userModel = new UserModel(storage);
  userModel.createUser({
    userId: 'author-2',
    username: 'author2',
    passwordHash: 'secret',
    role: 'author',
    status: 'active'
  });
  userModel.createSession({ userId: 'author-2', role: 'author' });

  const service = new ManuscriptService({
    userModel,
    manuscriptModel: new ManuscriptModel(storage)
  });

  const result = service.saveDraft({
    title: 'Draft with file',
    file: {
      name: 'draft.pdf',
      type: 'application/pdf',
      size: 1234
    }
  });

  assert.equal(result.statusCode, 200);
  const manuscripts = storage.readJson(STORAGE_KEYS.MANUSCRIPTS, []);
  assert.equal(manuscripts.length, 1);
  assert.equal(manuscripts[0].file.extension, '.pdf');
});
