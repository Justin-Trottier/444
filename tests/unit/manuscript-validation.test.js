const test = require('node:test');
const assert = require('node:assert/strict');

const {
  extractExtension,
  isBlank,
  isValidEmail,
  normalizeCsvToArray,
  validateFileSize,
  validateManuscriptSubmission,
  validateManuscriptFileType,
  validateSubmissionFields,
  validateTitleLength
} = require('../../src/lib/validation');

test('T023: accepts supported manuscript file type', () => {
  const result = validateManuscriptFileType({
    name: 'paper.pdf',
    type: 'application/pdf',
    size: 1024
  });

  assert.equal(result.isValid, true);
});

test('T023: rejects unsupported manuscript file type', () => {
  const result = validateManuscriptFileType({
    name: 'paper.txt',
    type: 'text/plain',
    size: 1024
  });

  assert.equal(result.isValid, false);
  assert.equal(result.message, 'Source files must be PDF, Word, or Latex.');
});

test('T026: validates title length lower/upper bounds', () => {
  assert.equal(validateTitleLength('AI').isValid, false);
  assert.equal(validateTitleLength('AI in Healthcare').isValid, true);
  assert.equal(validateTitleLength('x'.repeat(201)).isValid, false);
});

test('validation helpers: cover extension parsing, blank checks, email, and csv normalization', () => {
  assert.equal(extractExtension('paper.PDF'), '.pdf');
  assert.equal(extractExtension('paper'), '');
  assert.equal(isBlank('   '), true);
  assert.equal(isBlank('hello'), false);
  assert.equal(isValidEmail('a@b.com'), true);
  assert.equal(isValidEmail('bad_email'), false);
  assert.equal(isValidEmail('   '), false);
  assert.deepEqual(normalizeCsvToArray('a, b, ,c'), ['a', 'b', 'c']);
  assert.deepEqual(normalizeCsvToArray([' x ', '', 'y']), ['x', 'y']);
  assert.deepEqual(normalizeCsvToArray(42), []);
});

test('validation helpers: file size boundaries and mime mismatch', () => {
  assert.equal(validateFileSize({ size: 0 }).isValid, false);
  assert.equal(validateFileSize({ size: 7 * 1024 * 1024 + 1 }).isValid, false);
  assert.equal(validateFileSize({ size: 2048 }).isValid, true);

  const mimeMismatch = validateManuscriptFileType({
    name: 'paper.docx',
    type: 'application/pdf'
  });
  assert.equal(mimeMismatch.isValid, false);
});

test('validation helpers: submission field and manuscript submission errors', () => {
  const fieldValidation = validateSubmissionFields({
    title: '  ',
    authors: '',
    affiliation: '',
    contactEmail: 'bad',
    abstract: '',
    keywords: ''
  });

  assert.equal(fieldValidation.isValid, false);
  assert.ok(fieldValidation.errors.includes('Contact email is invalid.'));
  assert.ok(fieldValidation.errors.includes('Affiliation is required.'));

  const submissionValidation = validateManuscriptSubmission({
    title: 'Good title',
    authors: 'Jane',
    affiliation: 'CMS',
    contactEmail: 'jane@example.com',
    abstract: 'Abstract',
    keywords: 'AI'
  });
  assert.equal(submissionValidation.isValid, false);
  assert.equal(submissionValidation.fileErrors[0], 'Manuscript file is required.');
});
