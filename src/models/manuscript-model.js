const { STORAGE_KEYS, getStorage } = require('../lib/storage');

class ManuscriptModel {
  // Task: T005
  constructor(storage = getStorage()) {
    this.storage = storage;
  }

  // Task: T013
  getAll() {
    return this.storage.readJson(STORAGE_KEYS.MANUSCRIPTS, []);
  }

  // Task: T013
  saveAll(submissions) {
    this.storage.writeJson(STORAGE_KEYS.MANUSCRIPTS, submissions);
  }

  // Task: T013
  createSubmission(data) {
    const submissions = this.getAll();
    const now = Date.now();
    const submissionId = data.submissionId || `sub_${now}_${Math.random().toString(16).slice(2, 10)}`;
    const fileData = data.file || null;

    const submission = {
      submissionId,
      authorUserId: data.authorUserId,
      title: data.title,
      authors: data.authors,
      affiliation: data.affiliation,
      contactEmail: data.contactEmail,
      abstract: data.abstract,
      keywords: data.keywords,
      status: data.status || 'draft',
      refereeId: data.refereeId || null,
      createdAt: data.createdAt || new Date(now).toISOString()
    };

    // Task: T013
    if (fileData) {
      submission.file = {
        fileId: fileData.fileId || `file_${now}_${Math.random().toString(16).slice(2, 10)}`,
        originalFilename: fileData.originalFilename,
        storagePath: fileData.storagePath,
        mimeType: fileData.mimeType,
        extension: fileData.extension,
        sizeBytes: fileData.sizeBytes
      };
    }

    submissions.push(submission);
    this.saveAll(submissions);
    return submission;
  }

  // Task: T013
  upsertDraftByAuthor(authorUserId, data) {
    const submissions = this.getAll();
    const nowIso = new Date().toISOString();
    const existingIndex = submissions.findIndex((entry) => entry.authorUserId === authorUserId && entry.status === 'draft');

    if (existingIndex === -1) {
      return this.createSubmission({
        authorUserId,
        ...data,
        status: 'draft',
        createdAt: nowIso
      });
    }

    const existing = submissions[existingIndex];
    const nextSubmission = {
      ...existing,
      ...data,
      submissionId: existing.submissionId,
      authorUserId: existing.authorUserId,
      refereeId: existing.refereeId || null,
      status: 'draft',
      updatedAt: nowIso
    };

    if (!data.file) {
      nextSubmission.file = existing.file;
    }

    submissions[existingIndex] = nextSubmission;
    this.saveAll(submissions);
    return nextSubmission;
  }

  // Task: T013
  findBySubmissionId(submissionId) {
    return this.getAll().find((entry) => entry.submissionId === submissionId) || null;
  }

  // Task: T013
  listByAuthor(authorUserId) {
    return this.getAll().filter((entry) => entry.authorUserId === authorUserId);
  }

  // Task: T013
  listSubmitted() {
    return this.getAll().filter((entry) => entry.status === 'submitted');
  }

  // Task: T013
  assignReferee(submissionId, refereeId) {
    const submissions = this.getAll();
    const entryIndex = submissions.findIndex((entry) => entry.submissionId === submissionId);

    if (entryIndex === -1) {
      return {
        ok: false,
        error: 'manuscript_not_found'
      };
    }

    const entry = submissions[entryIndex];
    if (entry.status !== 'submitted') {
      return {
        ok: false,
        error: 'manuscript_not_submitted'
      };
    }

    const updatedEntry = {
      ...entry,
      refereeId,
      refereeAssignedAt: new Date().toISOString()
    };
    submissions[entryIndex] = updatedEntry;
    this.saveAll(submissions);

    return {
      ok: true,
      manuscript: updatedEntry
    };
  }
}

module.exports = {
  ManuscriptModel
};
