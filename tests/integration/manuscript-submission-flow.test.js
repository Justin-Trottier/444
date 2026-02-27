const test = require('node:test');
const assert = require('node:assert/strict');

const { Storage, STORAGE_KEYS } = require('../../src/lib/storage');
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

test('negative: unsupported file type maps to unsupported_file_format', () => {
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

  const result = service.submit({
    ...createValidPayload(),
    file: {
      name: 'paper.txt',
      type: 'text/plain',
      size: 100
    }
  });

  assert.equal(result.statusCode, 422);
  assert.equal(result.body.error, 'unsupported_file_format');
});

test('negative: oversized file maps to file_too_large', () => {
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

  const result = service.submit({
    ...createValidPayload(),
    file: {
      name: 'paper.pdf',
      type: 'application/pdf',
      size: 9 * 1024 * 1024
    }
  });

  assert.equal(result.statusCode, 422);
  assert.equal(result.body.error, 'file_too_large');
});

test('negative: manuscript model list and final-decision missing-submission paths', () => {
  const storage = createStorage();
  const model = new ManuscriptModel(storage);

  model.createSubmission({
    submissionId: 'sub-a',
    authorUserId: 'author-a',
    title: 'A',
    authors: 'A',
    affiliation: 'CMS',
    contactEmail: 'a@test.com',
    abstract: 'Abstract',
    keywords: 'KW',
    status: 'submitted'
  });

  assert.equal(model.listByAuthor('author-a').length, 1);
  assert.equal(model.listSubmitted().length, 1);
  assert.deepEqual(
    model.transitionToFinalDecision({ submissionId: 'missing', editorUserId: 'e1', decision: 'accept' }),
    { ok: false, error: 'manuscript_not_found' }
  );
  assert.equal(model.listAssignedToReferee('ref-1').length, 0);

  model.createSubmission({
    submissionId: 'sub-b',
    authorUserId: 'author-b',
    title: 'B',
    authors: 'B',
    affiliation: 'CMS',
    contactEmail: 'b@test.com',
    abstract: 'Abstract',
    keywords: 'KW',
    status: 'submitted',
    refereeId: 'ref-1',
    assignmentStatus: 'assigned'
  });
  model.createSubmission({
    submissionId: 'sub-c',
    authorUserId: 'author-c',
    title: 'C',
    authors: 'C',
    affiliation: 'CMS',
    contactEmail: 'c@test.com',
    abstract: 'Abstract',
    keywords: 'KW',
    status: 'submitted'
  });
  assert.equal(model.listAssignedToReferee('ref-1').length, 1);
  assert.equal(model.listAssignedToReferee('ref-missing').length, 0);
});

test('controller: file selection fallback order is request.file then manuscriptFile then body.file then null', () => {
  const captured = [];
  const controller = new ManuscriptController({
    submit(payload) {
      captured.push(payload.file);
      return { statusCode: 201, body: { ok: true } };
    },
    saveDraft(payload) {
      captured.push(payload.file);
      return { statusCode: 200, body: { ok: true } };
    }
  });

  const reqFile = { name: 'req.pdf' };
  const manuscriptFile = { name: 'manuscript.pdf' };
  const bodyFile = { name: 'body.pdf' };

  controller.post({ body: { manuscriptFile, file: bodyFile }, file: reqFile });
  controller.post({ body: { manuscriptFile, file: bodyFile } });
  controller.post({ body: { file: bodyFile } });
  controller.post({});
  controller.postDraft({ body: { manuscriptFile, file: bodyFile }, file: reqFile });
  controller.postDraft({ body: { manuscriptFile, file: bodyFile } });
  controller.postDraft({ body: { file: bodyFile } });
  controller.postDraft({});

  assert.equal(captured[0].name, 'req.pdf');
  assert.equal(captured[1].name, 'manuscript.pdf');
  assert.equal(captured[2].name, 'body.pdf');
  assert.equal(captured[3], null);
  assert.equal(captured[4].name, 'req.pdf');
  assert.equal(captured[5].name, 'manuscript.pdf');
  assert.equal(captured[6].name, 'body.pdf');
  assert.equal(captured[7], null);
});

test('model: assignment status helper reaches null path when referee assignment is absent', () => {
  const storage = createStorage();
  const model = new ManuscriptModel(storage);

  model.createSubmission({
    submissionId: 'sub-unassigned',
    authorUserId: 'author-1',
    title: 'Unassigned',
    authors: 'Author',
    affiliation: 'CMS',
    contactEmail: 'u@test.com',
    abstract: 'Abstract',
    keywords: 'KW',
    status: 'submitted',
    refereeId: null,
    assignmentStatus: null
  });

  const response = model.respondToAssignment({
    submissionId: 'sub-unassigned',
    refereeUserId: null,
    decision: 'accepted'
  });

  assert.equal(response.ok, false);
  assert.equal(response.error, 'assignment_not_pending');
});

test('service: submission redirect falls back to /home when session.homePath is missing', () => {
  const storage = createStorage();
  const manuscriptModel = new ManuscriptModel(storage);
  const service = new ManuscriptService({
    manuscriptModel,
    userModel: {
      getCurrentSession() {
        return { userId: 'author-1' };
      }
    }
  });

  const result = service.submit(createValidPayload());
  assert.equal(result.statusCode, 201);
  assert.equal(result.body.redirectTo, '/home');
});

test('service: submit returns validation_error for non-file field failures', () => {
  const storage = createStorage();
  const service = new ManuscriptService({
    manuscriptModel: new ManuscriptModel(storage),
    userModel: {
      getCurrentSession() {
        return { userId: 'author-1', homePath: '/dashboard' };
      }
    }
  });

  const result = service.submit({
    ...createValidPayload(),
    title: '',
    contactEmail: 'invalid-email'
  });
  assert.equal(result.statusCode, 422);
  assert.equal(result.body.error, 'validation_error');
});
