const { STORAGE_KEYS, getStorage } = require('../lib/storage');

// Task: T013
function getAssignmentStatus(entry) {
  if (entry.assignmentStatus) {
    return entry.assignmentStatus;
  }

  return entry.refereeId ? 'assigned' : null;
}

// Task: T013
function normalizeFinalDecision(decision) {
  const normalized = String(decision || '').trim().toLowerCase();
  if (normalized === 'accept' || normalized === 'accepted') {
    return 'accepted';
  }

  if (normalized === 'reject' || normalized === 'rejected') {
    return 'rejected';
  }

  return null;
}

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
      assignmentStatus: data.assignmentStatus || null,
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
      assignmentStatus: 'assigned',
      refereeAssignedAt: new Date().toISOString()
    };
    submissions[entryIndex] = updatedEntry;
    this.saveAll(submissions);

    return {
      ok: true,
      manuscript: updatedEntry
    };
  }

  // Task: T013
  listAssignedToReferee(refereeUserId) {
    return this.getAll().filter((entry) => (
      entry.refereeId === refereeUserId && getAssignmentStatus(entry) === 'assigned'
    ));
  }

  // Task: T013
  respondToAssignment({ submissionId, refereeUserId, decision }) {
    const normalizedDecision = String(decision || '').toLowerCase();
    if (normalizedDecision !== 'accepted' && normalizedDecision !== 'declined') {
      return {
        ok: false,
        error: 'invalid_decision'
      };
    }

    const submissions = this.getAll();
    const entryIndex = submissions.findIndex((entry) => entry.submissionId === submissionId);
    if (entryIndex === -1) {
      return {
        ok: false,
        error: 'manuscript_not_found'
      };
    }

    const entry = submissions[entryIndex];
    if (entry.refereeId !== refereeUserId) {
      return {
        ok: false,
        error: 'assignment_not_owned'
      };
    }

    const currentStatus = getAssignmentStatus(entry);
    if (currentStatus !== 'assigned') {
      return {
        ok: false,
        error: 'assignment_not_pending'
      };
    }

    const nowIso = new Date().toISOString();
    const updatedEntry = {
      ...entry,
      assignmentStatus: normalizedDecision,
      assignmentRespondedAt: nowIso,
      acceptedAt: normalizedDecision === 'accepted' ? nowIso : entry.acceptedAt || null,
      declinedAt: normalizedDecision === 'declined' ? nowIso : entry.declinedAt || null
    };
    submissions[entryIndex] = updatedEntry;
    this.saveAll(submissions);

    return {
      ok: true,
      manuscript: updatedEntry
    };
  }

  // Task: T013
  transitionToFinalDecision({ submissionId, editorUserId, decision }) {
    const normalizedDecision = normalizeFinalDecision(decision);
    if (!normalizedDecision) {
      return {
        ok: false,
        error: 'invalid_decision'
      };
    }

    const submissions = this.getAll();
    const entryIndex = submissions.findIndex((entry) => entry.submissionId === submissionId);
    if (entryIndex === -1) {
      return {
        ok: false,
        error: 'manuscript_not_found'
      };
    }

    const entry = submissions[entryIndex];
    if (entry.status === 'accepted' || entry.status === 'rejected') {
      return {
        ok: false,
        error: 'decision_already_finalized'
      };
    }

    if (entry.status !== 'submitted') {
      return {
        ok: false,
        error: 'manuscript_not_decidable'
      };
    }

    const nowIso = new Date().toISOString();
    const updatedEntry = {
      ...entry,
      status: normalizedDecision,
      decisionByEditorId: editorUserId,
      decidedAt: nowIso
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
