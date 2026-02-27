const { ManuscriptModel } = require('../models/manuscript-model');
const { UserModel } = require('../models/user-model');

class ReviewAssignmentService {
  // Task: T006
  constructor({ manuscriptModel, userModel } = {}) {
    this.manuscriptModel = manuscriptModel || new ManuscriptModel();
    this.userModel = userModel || new UserModel();
  }

  // Task: T014
  getPendingAssignments(refereeUserId) {
    const assignments = this.manuscriptModel.listAssignedToReferee(refereeUserId).map((entry) => ({
      submissionId: entry.submissionId,
      title: entry.title,
      status: entry.assignmentStatus || 'assigned'
    }));

    return {
      ok: true,
      statusCode: 200,
      body: {
        assignments
      }
    };
  }

  // Task: T014
  respondToAssignment({ submissionId, decision, refereeUserId }) {
    const result = this.manuscriptModel.respondToAssignment({
      submissionId,
      refereeUserId,
      decision
    });

    if (!result.ok) {
      if (result.error === 'invalid_decision') {
        return {
          ok: false,
          statusCode: 422,
          body: {
            error: result.error,
            message: 'Decision must be accepted or declined.'
          }
        };
      }

      if (result.error === 'manuscript_not_found') {
        return {
          ok: false,
          statusCode: 404,
          body: {
            error: result.error,
            message: 'Assignment not found.'
          }
        };
      }

      if (result.error === 'assignment_not_owned') {
        return {
          ok: false,
          statusCode: 403,
          body: {
            error: result.error,
            message: 'You can only respond to your own assignments.'
          }
        };
      }

      return {
        ok: false,
        statusCode: 409,
        body: {
          error: result.error,
          message: 'Assignment is no longer pending.'
        }
      };
    }

    return {
      ok: true,
      statusCode: 200,
      body: {
        status: 'success',
        message: `Assignment ${result.manuscript.assignmentStatus}.`,
        submissionId: result.manuscript.submissionId,
        assignmentStatus: result.manuscript.assignmentStatus
      }
    };
  }
}

module.exports = {
  ReviewAssignmentService
};
