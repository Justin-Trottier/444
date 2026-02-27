const test = require('node:test');
const assert = require('node:assert/strict');

const {
  validateManuscriptFileType,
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
