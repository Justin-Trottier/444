const { ManuscriptModel } = require('../models/manuscript-model');
const { UserModel } = require('../models/user-model');
const {
  extractExtension,
  validateDraftSubmission,
  validateManuscriptSubmission
} = require('../lib/validation');

class ManuscriptService {
  // Task: T006
  constructor({ manuscriptModel, userModel } = {}) {
    this.manuscriptModel = manuscriptModel || new ManuscriptModel();
    this.userModel = userModel || new UserModel();
  }

  // Task: T014
  submit(payload) {
    const session = this.userModel.getCurrentSession();

    // Task: T014
    if (!session) {
      return {
        ok: false,
        statusCode: 401,
        body: {
          error: 'unauthorized'
        }
      };
    }

    // Task: T024
    const validation = validateManuscriptSubmission(payload);
    if (!validation.isValid) {
      const allErrors = validation.fieldErrors.concat(validation.fileErrors);
      const error = validation.fileErrors.some((message) => message.includes('PDF, Word, or Latex'))
        ? 'unsupported_file_format'
        : validation.fileErrors.some((message) => message.includes('7MB'))
          ? 'file_too_large'
          : 'validation_error';

      return {
        ok: false,
        statusCode: 422,
        body: {
          error,
          message: allErrors[0] || 'Submission has invalid fields.',
          details: allErrors
        }
      };
    }

    const file = payload.file;
    const saved = this.manuscriptModel.createSubmission({
      authorUserId: session.userId,
      title: validation.normalized.title,
      authors: validation.normalized.authors,
      affiliation: validation.normalized.affiliation,
      contactEmail: validation.normalized.contactEmail,
      abstract: validation.normalized.abstract,
      keywords: validation.normalized.keywords,
      status: 'submitted',
      file: {
        originalFilename: file.name,
        storagePath: `local://manuscripts/${session.userId}/${Date.now()}_${file.name}`,
        mimeType: file.type,
        extension: extractExtension(file.name),
        sizeBytes: file.size
      }
    });

    // Task: T015
    return {
      ok: true,
      statusCode: 201,
      body: {
        status: 'success',
        message: 'Submission successful.',
        submissionId: saved.submissionId,
        redirectTo: session.homePath || '/home'
      }
    };
  }

  // Task: T014
  saveDraft(payload) {
    const session = this.userModel.getCurrentSession();

    // Task: T014
    if (!session) {
      return {
        ok: false,
        statusCode: 401,
        body: {
          error: 'unauthorized'
        }
      };
    }

    // Task: T022
    const validation = validateDraftSubmission(payload);
    if (!validation.isValid) {
      return {
        ok: false,
        statusCode: 422,
        body: {
          error: 'validation_error',
          message: validation.errors[0] || 'Draft has invalid fields.',
          details: validation.errors
        }
      };
    }

    const file = payload.file
      ? {
          originalFilename: payload.file.name,
          storagePath: `local://manuscripts/${session.userId}/${Date.now()}_${payload.file.name}`,
          mimeType: payload.file.type,
          extension: extractExtension(payload.file.name),
          sizeBytes: payload.file.size
        }
      : undefined;

    // Task: T014
    const draft = this.manuscriptModel.upsertDraftByAuthor(session.userId, {
      ...validation.normalized,
      ...(file ? { file } : {})
    });

    // Task: T015
    return {
      ok: true,
      statusCode: 200,
      body: {
        status: 'success',
        message: 'Draft saved.',
        submissionId: draft.submissionId
      }
    };
  }
}

module.exports = {
  ManuscriptService
};
