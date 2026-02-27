const test = require('node:test');
const assert = require('node:assert/strict');

const { Storage, STORAGE_KEYS } = require('../../src/lib/storage');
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

function seedCommonRecords(storage) {
  const userModel = new UserModel(storage);
  const manuscriptModel = new ManuscriptModel(storage);

  userModel.createUser({ userId: 'editor-1', username: 'editor', passwordHash: 'pw', role: 'EDITOR', status: 'active' });
  userModel.createUser({ userId: 'author-1', username: 'author', passwordHash: 'pw', role: 'AUTHOR', status: 'active' });
  userModel.createUser({ userId: 'ref-1', username: 'referee@test.com', passwordHash: 'pw', role: 'REFEREE', status: 'active' });

  manuscriptModel.createSubmission({
    submissionId: 'sub-1',
    authorUserId: 'author-1',
    title: 'Paper A',
    authors: 'Author A',
    affiliation: 'CMS',
    contactEmail: 'author@example.com',
    abstract: 'Abstract',
    keywords: 'Systems',
    status: 'submitted'
  });

  return { userModel, manuscriptModel };
}

test('T011: editor assigns referee and manuscript record is updated', () => {
  const storage = createStorage();
  const { userModel, manuscriptModel } = seedCommonRecords(storage);
  userModel.createSession({ userId: 'editor-1', role: 'EDITOR' });

  const controller = new AssignRefereeController({
    userModel,
    service: new AssignRefereeService({ manuscriptModel, userModel })
  });

  const response = controller.post({
    body: {
      submissionId: 'sub-1',
      refereeId: 'ref-1'
    }
  });

  assert.equal(response.statusCode, 200);

  const manuscripts = storage.readJson(STORAGE_KEYS.MANUSCRIPTS, []);
  assert.equal(manuscripts[0].refereeId, 'ref-1');
});

test('T020: non-editor session is rejected from referee assignment', () => {
  const storage = createStorage();
  const { userModel, manuscriptModel } = seedCommonRecords(storage);
  userModel.createSession({ userId: 'author-1', role: 'AUTHOR' });

  const controller = new AssignRefereeController({
    userModel,
    service: new AssignRefereeService({ manuscriptModel, userModel })
  });

  const response = controller.post({
    body: {
      submissionId: 'sub-1',
      refereeId: 'ref-1'
    }
  });

  assert.equal(response.statusCode, 403);
  assert.equal(response.body.error, 'forbidden');
});

test('negative: unauthenticated users are rejected for get and post', () => {
  const storage = createStorage();
  const { userModel, manuscriptModel } = seedCommonRecords(storage);
  userModel.clearCurrentSession();

  const controller = new AssignRefereeController({
    userModel,
    service: new AssignRefereeService({ manuscriptModel, userModel })
  });

  const getResponse = controller.get();
  const postResponse = controller.post({ body: { submissionId: 'sub-1', refereeId: 'ref-1' } });

  assert.equal(getResponse.statusCode, 401);
  assert.equal(postResponse.statusCode, 401);
});

test('negative: invalid referee and missing manuscript return mapped errors', () => {
  const storage = createStorage();
  const { userModel, manuscriptModel } = seedCommonRecords(storage);
  userModel.createSession({ userId: 'editor-1', role: 'EDITOR' });
  userModel.createUser({ userId: 'author-2', username: 'author2', passwordHash: 'pw', role: 'AUTHOR', status: 'active' });

  const controller = new AssignRefereeController({
    userModel,
    service: new AssignRefereeService({ manuscriptModel, userModel })
  });

  const invalidReferee = controller.post({ body: { submissionId: 'sub-1', refereeId: 'author-2' } });
  const missingManuscript = controller.post({ body: { submissionId: 'missing', refereeId: 'ref-1' } });

  assert.equal(invalidReferee.statusCode, 422);
  assert.equal(invalidReferee.body.error, 'invalid_referee');
  assert.equal(missingManuscript.statusCode, 404);
  assert.equal(missingManuscript.body.error, 'manuscript_not_found');
});

test('negative: get endpoint returns manuscript/referee view model for editor session', () => {
  const storage = createStorage();
  const { userModel, manuscriptModel } = seedCommonRecords(storage);
  userModel.createSession({ userId: 'editor-1', role: 'EDITOR' });

  const controller = new AssignRefereeController({
    userModel,
    service: new AssignRefereeService({ manuscriptModel, userModel })
  });

  const response = controller.get();
  assert.equal(response.statusCode, 200);
  assert.equal(response.body.manuscripts.length, 1);
  assert.equal(response.body.referees.length, 1);
});

test('negative: session without role is forbidden for assign referee', () => {
  const storage = createStorage();
  const { userModel, manuscriptModel } = seedCommonRecords(storage);
  userModel.setCurrentSession({ sessionId: 's1', userId: 'editor-1' });

  const controller = new AssignRefereeController({
    userModel,
    service: new AssignRefereeService({ manuscriptModel, userModel })
  });

  assert.equal(controller.get().statusCode, 403);
  assert.equal(controller.post({ body: { submissionId: 'sub-1', refereeId: 'ref-1' } }).statusCode, 403);
});
