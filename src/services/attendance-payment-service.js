const { validateAttendancePayment, mapGatewayFailure } = require('../lib/attendance-payment-validator');
const { AttendancePaymentModel } = require('../models/attendance-payment-model');

class PaymentService {
  // Task: T006
  constructor({ attendancePaymentModel } = {}) {
    this.attendancePaymentModel = attendancePaymentModel || new AttendancePaymentModel();
  }

  // Task: T014
  payForAttendance({ actorUserId, payload }) {
    if (String(actorUserId || '') !== String(payload.userId || '')) {
      return {
        ok: false,
        statusCode: 403,
        body: {
          error: 'forbidden',
          message: 'You can only pay for your own registration.'
        }
      };
    }

    const existingPaid = this.attendancePaymentModel.findPaidRegistration({
      userId: payload.userId,
      conferenceId: payload.conferenceId
    });
    if (existingPaid) {
      return {
        ok: false,
        statusCode: 409,
        body: {
          error: 'already_registered',
          message: 'Attendance is already paid for this user.',
          registrationId: existingPaid.attendanceRegistrationId
        }
      };
    }

    const validation = validateAttendancePayment(payload);
    if (!validation.isValid) {
      return {
        ok: false,
        statusCode: 400,
        body: {
          error: 'invalid_payment_input',
          message: validation.errors[0],
          errors: validation.errors
        }
      };
    }

    const expectedFee = this.attendancePaymentModel.getConferenceFeeUsd(validation.normalized.conferenceId);
    if (validation.normalized.amountUsd !== expectedFee) {
      return {
        ok: false,
        statusCode: 400,
        body: {
          error: 'invalid_amount',
          message: `Attendance fee is USD ${expectedFee}.`
        }
      };
    }

    const registration = this.attendancePaymentModel.createOrUpdatePendingRegistration({
      userId: validation.normalized.userId,
      conferenceId: validation.normalized.conferenceId
    });

    const gateway = this.processCardCharge(validation.normalized.card);
    const cardLast4 = validation.normalized.card.number.slice(-4);

    if (!gateway.approved) {
      this.attendancePaymentModel.createPaymentAttempt({
        userId: validation.normalized.userId,
        conferenceId: validation.normalized.conferenceId,
        amountUsd: validation.normalized.amountUsd,
        currency: validation.normalized.currency,
        cardLast4,
        gatewayStatus: 'declined',
        declineReason: gateway.reason
      });

      return {
        ok: false,
        statusCode: 402,
        body: {
          error: 'payment_declined',
          message: mapGatewayFailure(gateway.reason),
          reason: gateway.reason
        }
      };
    }

    const attempt = this.attendancePaymentModel.createPaymentAttempt({
      userId: validation.normalized.userId,
      conferenceId: validation.normalized.conferenceId,
      amountUsd: validation.normalized.amountUsd,
      currency: validation.normalized.currency,
      cardLast4,
      gatewayStatus: 'approved',
      gatewayTransactionId: gateway.transactionId
    });

    const paidRegistration = this.attendancePaymentModel.markRegistrationPaid({
      registrationId: registration.attendanceRegistrationId,
      paymentAttemptId: attempt.paymentAttemptId
    });
    const ticket = this.attendancePaymentModel.createTicket({
      attendanceRegistrationId: paidRegistration.attendanceRegistrationId,
      userId: paidRegistration.userId,
      conferenceId: paidRegistration.conferenceId
    });

    return {
      ok: true,
      statusCode: 200,
      body: {
        status: 'success',
        registrationId: paidRegistration.attendanceRegistrationId,
        paymentConfirmationId: attempt.paymentAttemptId,
        gatewayTransactionId: attempt.gatewayTransactionId,
        ticketId: ticket.ticketId,
        ticketCode: ticket.ticketCode,
        amountUsd: validation.normalized.amountUsd,
        currency: validation.normalized.currency,
        paidAt: attempt.attemptedAt
      }
    };
  }

  // Task: T031
  resendTicket({ actorUserId, conferenceId }) {
    const registration = this.attendancePaymentModel.findPaidRegistration({ userId: actorUserId, conferenceId });
    if (!registration) {
      return {
        ok: false,
        statusCode: 404,
        body: {
          error: 'ticket_not_found',
          message: 'No paid attendance ticket exists for this user.'
        }
      };
    }

    const ticket = this.attendancePaymentModel.findTicketByRegistrationId(registration.attendanceRegistrationId);
    if (!ticket) {
      return {
        ok: false,
        statusCode: 404,
        body: {
          error: 'ticket_not_found',
          message: 'No paid attendance ticket exists for this user.'
        }
      };
    }

    const resent = this.attendancePaymentModel.incrementTicketResend(ticket.ticketId);
    return {
      ok: true,
      statusCode: 200,
      body: {
        status: 'resent',
        ticketId: resent.ticketId,
        resendCount: resent.resendCount
      }
    };
  }

  // Task: T014
  processCardCharge(card) {
    const normalizedNumber = String(card.number || '');
    const isDeclined = normalizedNumber.endsWith('0000');
    if (isDeclined) {
      return {
        approved: false,
        reason: 'declined_insufficient_funds'
      };
    }

    return {
      approved: true,
      transactionId: `gw_${Date.now()}_${Math.random().toString(16).slice(2, 10)}`
    };
  }
}

module.exports = {
  PaymentService,
  AttendancePaymentService: PaymentService
};
