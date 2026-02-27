const { ManuscriptModel } = require('../models/manuscript-model');
const { UserModel, USER_ROLES } = require('../models/user-model');

class AssignRefereeService {
  // Task: T006
  constructor({ manuscriptModel, userModel } = {}) {
    this.manuscriptModel = manuscriptModel || new ManuscriptModel();
    this.userModel = userModel || new UserModel();
  }

  // Task: T014
  getViewModel() {
    const manuscripts = this.manuscriptModel.listSubmitted().map((entry) => ({
      submissionId: entry.submissionId,
      title: entry.title,
      status: entry.status,
      refereeId: entry.refereeId || null
    }));

    const referees = this.userModel.findByRole(USER_ROLES.REFEREE).map((user) => ({
      userId: user.userId,
      username: user.username
    }));

    return {
      ok: true,
      statusCode: 200,
      body: {
        manuscripts,
        referees
      }
    };
  }

  // Task: T014
  assign({ submissionId, refereeId }) {
    const referee = this.userModel.findById(refereeId);

    if (!referee || referee.role !== USER_ROLES.REFEREE) {
      return {
        ok: false,
        statusCode: 422,
        body: {
          error: 'invalid_referee',
          message: 'Selected user is not a referee.'
        }
      };
    }

    const assignment = this.manuscriptModel.assignReferee(submissionId, refereeId);

    if (!assignment.ok) {
      const statusCode = assignment.error === 'manuscript_not_found' ? 404 : 409;
      return {
        ok: false,
        statusCode,
        body: {
          error: assignment.error,
          message: assignment.error === 'manuscript_not_found'
            ? 'Manuscript not found.'
            : 'Referee assignment is only allowed for submitted manuscripts.'
        }
      };
    }

    return {
      ok: true,
      statusCode: 200,
      body: {
        status: 'success',
        message: 'Referee assigned.',
        submissionId: assignment.manuscript.submissionId,
        refereeId: assignment.manuscript.refereeId
      }
    };
  }
}

module.exports = {
  AssignRefereeService
};
