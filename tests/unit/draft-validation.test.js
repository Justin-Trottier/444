const test = require('node:test');
const assert = require('node:assert/strict');

const { validateDraftSubmission } = require('../../src/lib/validation');

test('T012: allows valid partial draft without file', () => {
  const result = validateDraftSubmission({
    title: 'AI in Healthcare',
    authors: 'Sarah, Mike',
    abstract: ''
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.normalized, {
    title: 'AI in Healthcare',
    authors: ['Sarah', 'Mike']
  });
});

test('T021: rejects invalid draft email when provided', () => {
  const result = validateDraftSubmission({
    title: 'AI in Healthcare',
    contactEmail: 'author_at_gmail'
  });

  assert.equal(result.isValid, false);
  assert.equal(result.errors[0], 'Invalid email address.');
});
