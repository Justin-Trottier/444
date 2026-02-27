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

test('draft validation: rejects whitespace-only entered fields', () => {
  const result = validateDraftSubmission({
    title: '   ',
    contactEmail: '   ',
    affiliation: '   ',
    abstract: '   ',
    authors: '   ',
    keywords: '   '
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.includes('Title cannot be blank.'));
  assert.ok(result.errors.includes('Contact email cannot be blank.'));
  assert.ok(result.errors.includes('Affiliation cannot be blank.'));
  assert.ok(result.errors.includes('Abstract cannot be blank.'));
  assert.ok(result.errors.includes('Authors cannot be blank.'));
  assert.ok(result.errors.includes('Keywords cannot be blank.'));
});

test('draft validation: rejects invalid file type and oversized file', () => {
  const result = validateDraftSubmission({
    file: {
      name: 'paper.exe',
      type: 'application/octet-stream',
      size: 10 * 1024 * 1024
    }
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.some((message) => message.includes('PDF, Word, or Latex')));
  assert.ok(result.errors.some((message) => message.includes('7MB or smaller')));
});

test('draft validation: title length, authors, and keywords invalid branch coverage', () => {
  const result = validateDraftSubmission({
    title: 'ab',
    authors: ', ,',
    keywords: ', ,'
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.some((entry) => entry.includes('Title must be between')));
  assert.ok(result.errors.includes('Authors are invalid.'));
  assert.ok(result.errors.includes('Keywords are invalid.'));
});

test('draft validation: valid entered contact email and affiliation are normalized', () => {
  const result = validateDraftSubmission({
    contactEmail: '  author@example.com  ',
    affiliation: '  CMS Lab  '
  });

  assert.equal(result.isValid, true);
  assert.equal(result.normalized.contactEmail, 'author@example.com');
  assert.equal(result.normalized.affiliation, 'CMS Lab');
});

test('draft validation: valid keywords normalize into array', () => {
  const result = validateDraftSubmission({
    keywords: 'AI, Systems, Testing'
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.normalized.keywords, ['AI', 'Systems', 'Testing']);
});
