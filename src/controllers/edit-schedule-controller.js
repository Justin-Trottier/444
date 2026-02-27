const { UserModel, USER_ROLES } = require('../models/user-model');
const { EditScheduleService } = require('../services/edit-schedule-service');

class EditScheduleController {
  // Task: T007
  constructor({ service, userModel } = {}) {
    this.service = service || new EditScheduleService();
    this.userModel = userModel || new UserModel();
  }

  // Task: T015
  get(request = {}) {
    const session = this.ensureScheduleEditorSession();
    if (session && session.statusCode) {
      return session;
    }

    const scheduleId = request.params?.scheduleId || request.query?.scheduleId || request.body?.scheduleId;
    const result = this.service.getDraft({ scheduleId });

    return {
      statusCode: result.statusCode,
      body: result.body
    };
  }

  // Task: T015
  patch(request = {}) {
    const session = this.ensureScheduleEditorSession();
    if (session && session.statusCode) {
      return session;
    }

    const body = request.body || {};
    const result = this.service.saveFinal({
      scheduleId: body.scheduleId,
      changes: body.changes,
      editorUserId: session.userId,
      publish: body.publish !== false
    });

    return {
      statusCode: result.statusCode,
      body: result.body
    };
  }

  // Task: T023
  ensureScheduleEditorSession() {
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
          message: 'Only editors or administrators can edit schedules.'
        }
      };
    }

    return session;
  }
}

module.exports = {
  EditScheduleController
};
