const { ReviewAssignmentService } = require('../services/review-assignment-service');
const { UserModel, USER_ROLES } = require('../models/user-model');

class ReviewAssignmentController {
  // Task: T007
  constructor({ service, userModel } = {}) {
    this.service = service || new ReviewAssignmentService();
    this.userModel = userModel || new UserModel();
  }

  // Task: T015
  get() {
    const session = this.ensureRefereeSession();
    if (!session) {
      return this.forbiddenResponse();
    }

    const result = this.service.getPendingAssignments(session.userId);
    return {
      statusCode: result.statusCode,
      body: result.body
    };
  }

  // Task: T015
  post(request = {}) {
    const session = this.ensureRefereeSession();
    if (!session) {
      return this.forbiddenResponse();
    }

    const body = request.body || {};
    const result = this.service.respondToAssignment({
      submissionId: body.submissionId,
      decision: body.decision,
      refereeUserId: session.userId
    });

    return {
      statusCode: result.statusCode,
      body: result.body
    };
  }

  // Task: T023
  ensureRefereeSession() {
    const session = this.userModel.getCurrentSession();
    if (!session) {
      return null;
    }

    if (String(session.role || '').toUpperCase() !== USER_ROLES.REFEREE) {
      return null;
    }

    return session;
  }

  // Task: T023
  forbiddenResponse() {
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

    return {
      statusCode: 403,
      body: {
        error: 'forbidden',
        message: 'Only referees can accept or decline assignments.'
      }
    };
  }
}

module.exports = {
  ReviewAssignmentController
};
