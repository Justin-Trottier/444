const test = require('node:test');
const assert = require('node:assert/strict');

const {
  REQUIRED_REVIEW_COUNT,
  getCompletedReviewCount,
  getDecisionReadiness
} = require('../../src/lib/decision-eligibility');

// Task: T012
test('T012: readiness is true when review count reaches required threshold', () => {
  assert.equal(REQUIRED_REVIEW_COUNT, 3);
  const result = getDecisionReadiness([{ id: 1 }, { id: 2 }, { id: 3 }]);

  assert.equal(result.completedReviewCount, 3);
  assert.equal(result.isDecisionReady, true);
});

// Task: T021
test('T021: readiness is false when fewer than three reviews exist', () => {
  const result = getDecisionReadiness([{ id: 1 }, { id: 2 }]);

  assert.equal(getCompletedReviewCount([{ id: 1 }, { id: 2 }]), 2);
  assert.equal(result.requiredReviewCount, 3);
  assert.equal(result.isDecisionReady, false);
});
