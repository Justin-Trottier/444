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

    const submission = {
      submissionId,
      authorUserId: data.authorUserId,
      title: data.title,
      authors: data.authors,
      affiliation: data.affiliation,
      contactEmail: data.contactEmail,
      abstract: data.abstract,
      keywords: data.keywords,
      status: data.status || 'submitted',
      createdAt: data.createdAt || new Date(now).toISOString(),
      file: {
        fileId: data.file.fileId || `file_${now}_${Math.random().toString(16).slice(2, 10)}`,
        originalFilename: data.file.originalFilename,
        storagePath: data.file.storagePath,
        mimeType: data.file.mimeType,
        extension: data.file.extension,
        sizeBytes: data.file.sizeBytes
      }
    };

    submissions.push(submission);
    this.saveAll(submissions);
    return submission;
  }

  // Task: T013
  findBySubmissionId(submissionId) {
    return this.getAll().find((entry) => entry.submissionId === submissionId) || null;
  }

  // Task: T013
  listByAuthor(authorUserId) {
    return this.getAll().filter((entry) => entry.authorUserId === authorUserId);
  }
}

module.exports = {
  ManuscriptModel
};
