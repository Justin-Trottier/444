const { STORAGE_KEYS, getStorage } = require('../lib/storage');

class AttendancePaymentModel {
  // Task: T005
  constructor(storage = getStorage()) {
    this.storage = storage;
  }

  // Task: T013
  getConferenceFeeUsd() {
    return 200;
  }

  // Task: T013
  listPaymentAttempts() {
    return this.storage.readJson(STORAGE_KEYS.ATTENDANCE_PAYMENT_ATTEMPTS, []);
  }

  // Task: T013
  savePaymentAttempts(attempts) {
    this.storage.writeJson(STORAGE_KEYS.ATTENDANCE_PAYMENT_ATTEMPTS, attempts);
  }

  // Task: T013
  listRegistrations() {
    return this.storage.readJson(STORAGE_KEYS.ATTENDANCE_REGISTRATIONS, []);
  }

  // Task: T013
  saveRegistrations(registrations) {
    this.storage.writeJson(STORAGE_KEYS.ATTENDANCE_REGISTRATIONS, registrations);
  }

  // Task: T013
  listTickets() {
    return this.storage.readJson(STORAGE_KEYS.ATTENDANCE_TICKETS, []);
  }

  // Task: T013
  saveTickets(tickets) {
    this.storage.writeJson(STORAGE_KEYS.ATTENDANCE_TICKETS, tickets);
  }

  // Task: T030
  findRegistration({ userId, conferenceId }) {
    return this.listRegistrations().find((entry) => (
      entry.userId === userId && entry.conferenceId === conferenceId
    )) || null;
  }

  // Task: T030
  findPaidRegistration({ userId, conferenceId }) {
    return this.listRegistrations().find((entry) => (
      entry.userId === userId
      && entry.conferenceId === conferenceId
      && entry.paymentStatus === 'paid'
    )) || null;
  }

  // Task: T013
  createOrUpdatePendingRegistration({ userId, conferenceId }) {
    const registrations = this.listRegistrations();
    const index = registrations.findIndex((entry) => (
      entry.userId === userId && entry.conferenceId === conferenceId
    ));
    const nowIso = new Date().toISOString();

    if (index >= 0) {
      registrations[index] = {
        ...registrations[index],
        paymentStatus: registrations[index].paymentStatus || 'pending',
        updatedAt: nowIso
      };
      this.saveRegistrations(registrations);
      return registrations[index];
    }

    const registration = {
      attendanceRegistrationId: `att_reg_${Date.now()}_${Math.random().toString(16).slice(2, 10)}`,
      userId,
      conferenceId,
      paymentStatus: 'pending',
      registrationStatus: 'pending',
      paymentAttemptId: null,
      createdAt: nowIso,
      updatedAt: nowIso
    };

    registrations.push(registration);
    this.saveRegistrations(registrations);
    return registration;
  }

  // Task: T022
  createPaymentAttempt({
    userId,
    conferenceId,
    amountUsd,
    currency,
    cardLast4,
    gatewayStatus,
    gatewayTransactionId = null,
    declineReason = null
  }) {
    const attempts = this.listPaymentAttempts();
    const attempt = {
      paymentAttemptId: `att_pay_${Date.now()}_${Math.random().toString(16).slice(2, 10)}`,
      userId,
      conferenceId,
      amountUsd,
      currency,
      cardLast4,
      gatewayStatus,
      gatewayTransactionId,
      declineReason,
      attemptedAt: new Date().toISOString()
    };

    attempts.push(attempt);
    this.savePaymentAttempts(attempts);
    return attempt;
  }

  // Task: T013
  markRegistrationPaid({ registrationId, paymentAttemptId }) {
    const registrations = this.listRegistrations();
    const index = registrations.findIndex((entry) => entry.attendanceRegistrationId === registrationId);

    if (index === -1) {
      return null;
    }

    registrations[index] = {
      ...registrations[index],
      paymentStatus: 'paid',
      registrationStatus: 'active',
      paymentAttemptId,
      updatedAt: new Date().toISOString()
    };
    this.saveRegistrations(registrations);
    return registrations[index];
  }

  // Task: T013
  findTicketByRegistrationId(attendanceRegistrationId) {
    return this.listTickets().find((entry) => entry.attendanceRegistrationId === attendanceRegistrationId) || null;
  }

  // Task: T013
  createTicket({ attendanceRegistrationId, userId, conferenceId }) {
    const tickets = this.listTickets();
    const nowIso = new Date().toISOString();
    const ticket = {
      ticketId: `att_ticket_${Date.now()}_${Math.random().toString(16).slice(2, 10)}`,
      attendanceRegistrationId,
      userId,
      conferenceId,
      ticketCode: `TKT-${Math.random().toString(36).slice(2, 10).toUpperCase()}`,
      deliveryStatus: 'sent',
      deliveredAt: nowIso,
      deliveryChannel: 'email',
      resendCount: 0,
      createdAt: nowIso,
      updatedAt: nowIso
    };

    tickets.push(ticket);
    this.saveTickets(tickets);
    return ticket;
  }

  // Task: T030
  incrementTicketResend(ticketId) {
    const tickets = this.listTickets();
    const index = tickets.findIndex((entry) => entry.ticketId === ticketId);
    if (index === -1) {
      return null;
    }

    tickets[index] = {
      ...tickets[index],
      resendCount: Number(tickets[index].resendCount || 0) + 1,
      deliveryStatus: 'sent',
      deliveredAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.saveTickets(tickets);
    return tickets[index];
  }
}

module.exports = {
  AttendancePaymentModel
};
