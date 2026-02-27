// Task: T004
function normalizeCardNumber(value) {
  return String(value || '').replace(/[\s-]/g, '');
}

// Task: T004
function parseExpiry(expiry) {
  const raw = String(expiry || '').trim();
  const match = raw.match(/^(\d{2})\s*\/\s*(\d{2}|\d{4})$/);
  if (!match) {
    return null;
  }

  const month = Number(match[1]);
  const yearValue = Number(match[2]);
  const year = String(match[2]).length === 2 ? 2000 + yearValue : yearValue;

  if (month < 1 || month > 12) {
    return null;
  }

  return { month, year };
}

// Task: T004
function isExpiryInFuture({ month, year }) {
  const now = new Date();
  const currentMonth = now.getUTCMonth() + 1;
  const currentYear = now.getUTCFullYear();
  return year > currentYear || (year === currentYear && month >= currentMonth);
}

// Task: T004
function validateAttendancePayment(payload = {}) {
  const errors = [];
  const normalized = {
    userId: String(payload.userId || '').trim(),
    conferenceId: String(payload.conferenceId || '').trim(),
    amountUsd: Number(payload.amountUsd),
    currency: String(payload.currency || '').trim().toUpperCase(),
    card: {
      number: normalizeCardNumber(payload.card?.number),
      expiry: String(payload.card?.expiry || '').trim(),
      cvv: String(payload.card?.cvv || '').trim(),
      holderName: String(payload.card?.holderName || '').trim()
    }
  };

  if (!normalized.userId) {
    errors.push('User is required.');
  }

  if (!normalized.conferenceId) {
    errors.push('Conference is required.');
  }

  if (!Number.isFinite(normalized.amountUsd) || normalized.amountUsd <= 0) {
    errors.push('Amount must be greater than zero.');
  }

  if (normalized.currency !== 'USD') {
    errors.push('Only USD is accepted for attendance payment.');
  }

  if (!/^\d{16}$/.test(normalized.card.number)) {
    errors.push('Card number must be a valid 16-digit value.');
  }

  const parsedExpiry = parseExpiry(normalized.card.expiry);
  if (!parsedExpiry || !isExpiryInFuture(parsedExpiry)) {
    errors.push('Card expiry must be in MM/YY format and not in the past.');
  }

  if (!/^\d{3,4}$/.test(normalized.card.cvv)) {
    errors.push('CVV must be 3 or 4 digits.');
  }

  if (!normalized.card.holderName) {
    errors.push('Card holder name is required.');
  }

  return {
    isValid: errors.length === 0,
    errors,
    normalized
  };
}

// Task: T021
function mapGatewayFailure(reason = '') {
  if (reason === 'declined_insufficient_funds') {
    return 'Transaction declined. Please use a different card or retry later.';
  }

  return 'Transaction failed. Please verify your payment details.';
}

module.exports = {
  normalizeCardNumber,
  parseExpiry,
  validateAttendancePayment,
  mapGatewayFailure
};
