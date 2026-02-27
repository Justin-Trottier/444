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

function validRequest() {
  return {
    body: {
      title: 'Valid Manuscript Title',
      authors: 'Sarah, Mike',
      affiliation: 'CMS University',
      contactEmail: 'author@example.com',
      abstract: 'This is a valid abstract.',
      keywords: 'AI, Medicine'
    },
    file: {
      name: 'paper.pdf',
      type: 'application/pdf',
      size: 2 * 1024 * 1024
    }
  };
}

test('TC-10: successful manuscript submission', () => {
  const controller = createController();
  const response = controller.post(validRequest());

  assert.equal(response.statusCode, 201);
  assert.equal(response.body.status, 'success');
  assert.equal(typeof response.body.submissionId, 'string');
});

test('TC-11: upload unsupported file format', () => {
  const controller = createController();
  const request = validRequest();
  request.file = { name: 'paper.jpg', type: 'image/jpeg', size: 1024 };

  const response = controller.post(request);
  assert.equal(response.statusCode, 422);
  assert.equal(response.body.error, 'unsupported_file_format');
});

test('TC-12: upload oversized file', () => {
  const controller = createController();
  const request = validRequest();
  request.file = { name: 'paper.pdf', type: 'application/pdf', size: 8 * 1024 * 1024 };

  const response = controller.post(request);
  assert.equal(response.statusCode, 422);
  assert.equal(response.body.error, 'file_too_large');
});

test('TC-13: missing required field blocks submission', () => {
  const controller = createController();
  const request = validRequest();
  request.body.abstract = '   ';

  const response = controller.post(request);
  assert.equal(response.statusCode, 422);
  assert.equal(response.body.error, 'validation_error');
});
