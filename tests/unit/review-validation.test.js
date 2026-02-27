const test = require('node:test');
const assert = require('node:assert/strict');

const { validateReviewSubmission } = require('../../src/lib/validation');

// Task: T012
test('T012: validation passes for valid review payload', () => {
  const result = validateReviewSubmission({
    comments: 'This paper is clearly written and methodologically sound.',
    recommendation: 'Accept'
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, []);
  assert.equal(result.normalized.recommendation, 'Accept');
});

// Task: T021
test('T021: validation fails for blank required fields', () => {
  const result = validateReviewSubmission({
    comments: '   ',
    recommendation: '  '
  });

  assert.equal(result.isValid, false);
  assert.equal(result.errors[0], 'All fields are required.');
  assert.deepEqual(result.missingFields, ['comments', 'recommendation']);
});

// Task: T021
test('T021: validation fails for invalid recommendation and short comments', () => {
  const result = validateReviewSubmission({
    comments: 'short',
    recommendation: 'Maybe'
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.some((message) => message.includes('Comments must be between')));
  assert.ok(result.errors.some((message) => message.includes('Recommendation must be one of')));
});

test('review validation: recommendation missing is flagged in missingFields', () => {
  const result = validateReviewSubmission({
    comments: 'This is long enough to satisfy the minimum length requirement.',
    recommendation: ''
  });

  assert.equal(result.isValid, false);
  assert.deepEqual(result.missingFields, ['recommendation']);
});
