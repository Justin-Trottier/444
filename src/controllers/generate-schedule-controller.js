const { GenerateScheduleService } = require('../services/generate-schedule-service');
const { UserModel, USER_ROLES } = require('../models/user-model');

class GenerateScheduleController {
  // Task: T007
  constructor({ service, userModel } = {}) {
    this.service = service || new GenerateScheduleService();
    this.userModel = userModel || new UserModel();
  }

  // Task: T015
  post(request = {}) {
    const session = this.ensureScheduleAdminSession();
    if (session && session.statusCode) {
      return session;
    }

    const body = request.body || {};
    const result = this.service.generate({
      conferenceId: body.conferenceId || 'conf_default',
      adminId: session.userId
    });

    return {
      statusCode: result.statusCode,
      body: result.body
    };
  }

  // Task: T023
  ensureScheduleAdminSession() {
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

    const normalizedRole = String(session.role || '').toUpperCase();
    if (normalizedRole !== USER_ROLES.EDITOR && normalizedRole !== USER_ROLES.ADMIN) {
      return {
        statusCode: 403,
        body: {
          error: 'forbidden',
          message: 'Only editors or administrators can generate schedules.'
        }
      };
    }

    return session;
  }
}

module.exports = {
  GenerateScheduleController
};
