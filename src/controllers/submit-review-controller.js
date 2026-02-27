const { UserModel, USER_ROLES } = require('../models/user-model');
const { ManuscriptModel } = require('../models/manuscript-model');
const { SubmitReviewService } = require('../services/submit-review-service');

// Task: T013
function getAssignmentStatus(entry) {
  if (entry.assignmentStatus) {
    return entry.assignmentStatus;
  }

  return entry.refereeId ? 'assigned' : null;
}

class SubmitReviewController {
  // Task: T007
  constructor({ service, userModel, manuscriptModel } = {}) {
    this.service = service || new SubmitReviewService();
    this.userModel = userModel || new UserModel();
    this.manuscriptModel = manuscriptModel || new ManuscriptModel();
  }

  // Task: T015
  post(request = {}) {
    const session = this.ensureRefereeSession();
    if (!session) {
      return this.forbiddenResponse();
    }

    const body = request.body || {};
    const submissionId = body.submissionId;
    const manuscript = this.manuscriptModel.findBySubmissionId(submissionId);

    if (!manuscript) {
      return {
        statusCode: 404,
        body: {
          error: 'assignment_not_found',
          message: 'Assignment was not found.'
        }
      };
    }

    // Task: T015
    if (manuscript.refereeId !== session.userId) {
      return {
        statusCode: 403,
        body: {
          error: 'assignment_not_owned',
          message: 'You can only submit reviews for your own assignments.'
        }
      };
    }

    // Task: T015
    if (getAssignmentStatus(manuscript) !== 'accepted') {
      return {
        statusCode: 409,
        body: {
          error: 'assignment_not_accepted',
          message: 'Assignment must be accepted before submitting a review.'
        }
      };
    }

    const result = this.service.submit({
      submissionId,
      refereeUserId: session.userId,
      comments: body.comments,
      recommendation: body.recommendation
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
        message: 'Only referees can submit reviews.'
      }
    };
  }
}

module.exports = {
  SubmitReviewController
};
