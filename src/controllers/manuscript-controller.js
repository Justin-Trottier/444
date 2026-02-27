const { ManuscriptService } = require('../services/manuscript-service');

class ManuscriptController {
  // Task: T007
  constructor(service = new ManuscriptService()) {
    this.service = service;
  }

  // Task: T015
  post(request = {}) {
    const body = request.body || {};

    const payload = {
      title: body.title,
      authors: body.authors,
      affiliation: body.affiliation,
      contactEmail: body.contactEmail,
      abstract: body.abstract,
      keywords: body.keywords,
      file: request.file || body.manuscriptFile || body.file || null
    };

    const result = this.service.submit(payload);
    return {
      statusCode: result.statusCode,
      body: result.body
    };
  }

  // Task: T015
  postDraft(request = {}) {
    const body = request.body || {};
    const payload = {
      title: body.title,
      authors: body.authors,
      affiliation: body.affiliation,
      contactEmail: body.contactEmail,
      abstract: body.abstract,
      keywords: body.keywords,
      file: request.file || body.manuscriptFile || body.file || null
    };

    const result = this.service.saveDraft(payload);
    return {
      statusCode: result.statusCode,
      body: result.body
    };
  }
}

module.exports = {
  ManuscriptController
};
