const { AssignRefereeService } = require('../services/assign-referee-service');
const { UserModel, USER_ROLES } = require('../models/user-model');

class AssignRefereeController {
  // Task: T007
  constructor({ service, userModel } = {}) {
    this.service = service || new AssignRefereeService();
    this.userModel = userModel || new UserModel();
  }

  // Task: T015
  get() {
    const auth = this.ensureEditorSession();
    if (auth) {
      return auth;
    }

    const result = this.service.getViewModel();
    return {
      statusCode: result.statusCode,
      body: result.body
    };
  }

  // Task: T015
  post(request = {}) {
    const auth = this.ensureEditorSession();
    if (auth) {
      return auth;
    }

    const body = request.body || {};
    const result = this.service.assign({
      submissionId: body.submissionId,
      refereeId: body.refereeId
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
          message: 'Only editors can assign referees.'
        }
      };
    }

    return null;
  }
}

module.exports = {
  AssignRefereeController
};
