const { UserModel } = require('../models/user-model');
const { PaymentService } = require('../services/attendance-payment-service');

class AttendancePaymentController {
  // Task: T007
  constructor({ service, userModel } = {}) {
    this.service = service || new PaymentService();
    this.userModel = userModel || new UserModel();
  }

  // Task: T015
  post(request = {}) {
    const session = this.ensureSession();
    if (session && session.statusCode) {
      return session;
    }

    const payload = request.body || {};
    const result = this.service.payForAttendance({
      actorUserId: session.userId,
      payload
    });

    return {
      statusCode: result.statusCode,
      body: result.body
    };
  }

  // Task: T032
  postResend(request = {}) {
    const session = this.ensureSession();
    if (session && session.statusCode) {
      return session;
    }

    const conferenceId = request.body?.conferenceId;
    const result = this.service.resendTicket({
      actorUserId: session.userId,
      conferenceId
    });

    return {
      statusCode: result.statusCode,
      body: result.body
    };
  }

  // Task: T023
  ensureSession() {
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

    return session;
  }
}

module.exports = {
  AttendancePaymentController
};
