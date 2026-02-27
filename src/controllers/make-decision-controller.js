const { UserModel, USER_ROLES } = require('../models/user-model');
const { MakeDecisionService } = require('../services/make-decision-service');

class MakeDecisionController {
  // Task: T007
  constructor({ service, userModel } = {}) {
    this.service = service || new MakeDecisionService();
    this.userModel = userModel || new UserModel();
  }

  // Task: T015
  get(request = {}) {
    const session = this.ensureEditorSession();
    if (session && session.statusCode) {
      return session;
    }

    const submissionId = request.params?.submissionId || request.query?.submissionId || request.body?.submissionId;
    const result = this.service.getDecisionContext({ submissionId });
    return {
      statusCode: result.statusCode,
      body: result.body
    };
  }

  // Task: T015
  post(request = {}) {
    const session = this.ensureEditorSession();
    if (session && session.statusCode) {
      return session;
    }

    const body = request.body || {};
    const result = this.service.submitDecision({
      submissionId: body.submissionId,
      decision: body.decision,
      editorUserId: session.userId
    });

    return {
      statusCode: result.statusCode,
      body: result.body
    };
  }

  // Task: T023
  ensureEditorSession() {
    const session = this.userModel.getCurrentSession();
    if (!session) {
      return {
        statusCode: 401,
        body: {
          error: 'unauthorized',
          message: 'Login is required.'
        }
      };
    }

    if (String(session.role || '').toUpperCase() !== USER_ROLES.EDITOR) {
      return {
        statusCode: 403,
        body: {
          error: 'forbidden',
          message: 'Only editors can make final decisions.'
        }
      };
    }

    return session;
  }
}

module.exports = {
  MakeDecisionController
};
