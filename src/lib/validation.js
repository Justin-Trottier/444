const MAX_MANUSCRIPT_SIZE_BYTES = 7 * 1024 * 1024;
const TITLE_MIN_LENGTH = 3;
const TITLE_MAX_LENGTH = 200;

const ALLOWED_FILE_TYPES = {
  '.pdf': ['application/pdf'],
  '.doc': ['application/msword'],
  '.docx': ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  '.tex': ['application/x-tex', 'text/x-tex'],
  '.latex': ['application/x-latex', 'text/x-latex']
};

function isBlank(value) {
  return typeof value !== 'string' || value.trim().length === 0;
}

function normalizeCsvToArray(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }

  if (typeof value !== 'string') {
    return [];
  }

  return value.split(',').map((item) => item.trim()).filter(Boolean);
}

function isValidEmail(email) {
  if (isBlank(email)) {
    return false;
  }

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function extractExtension(fileName) {
  const name = String(fileName || '');
  const index = name.lastIndexOf('.');

  if (index < 0) {
    return '';
  }

  return name.slice(index).toLowerCase();
}

// Task: T026
function validateTitleLength(title, minLength = TITLE_MIN_LENGTH, maxLength = TITLE_MAX_LENGTH) {
  const normalizedTitle = typeof title === 'string' ? title.trim() : '';

  if (normalizedTitle.length < minLength || normalizedTitle.length > maxLength) {
    return {
      isValid: false,
      message: `Title must be between ${minLength} and ${maxLength} characters.`
    };
  }

  return { isValid: true };
}

// Task: T028
function validateManuscriptFileType(file) {
  const extension = extractExtension(file && file.name);
  const mimeType = String((file && file.type) || '').toLowerCase();

  const acceptedMimeTypes = ALLOWED_FILE_TYPES[extension];
  if (!acceptedMimeTypes) {
    return {
      isValid: false,
      message: 'Source files must be PDF, Word, or Latex.'
    };
  }

  if (!acceptedMimeTypes.includes(mimeType)) {
    return {
      isValid: false,
      message: 'Source files must be PDF, Word, or Latex.'
    };
  }

  return { isValid: true };
}

function validateFileSize(file) {
  const size = Number((file && file.size) || 0);

  if (size <= 0 || size > MAX_MANUSCRIPT_SIZE_BYTES) {
    return {
      isValid: false,
      message: 'Manuscript file must be 7MB or smaller.'
    };
  }

  return { isValid: true };
}

// Task: T004
function validateSubmissionFields(input) {
  const errors = [];

  if (!isValidEmail(input.contactEmail)) {
    errors.push('Contact email is invalid.');
  }

  if (isBlank(input.affiliation)) {
    errors.push('Affiliation is required.');
  }

  if (isBlank(input.abstract)) {
    errors.push('Abstract is required.');
  }

  const authors = normalizeCsvToArray(input.authors);
  if (authors.length === 0) {
    errors.push('Authors are required.');
  }

  const keywords = normalizeCsvToArray(input.keywords);
  if (keywords.length === 0) {
    errors.push('Keywords are required.');
  }

  if (Object.prototype.hasOwnProperty.call(input, 'title')) {
    const titleValidation = validateTitleLength(input.title);
    if (!titleValidation.isValid) {
      errors.push(titleValidation.message);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    normalized: {
      title: typeof input.title === 'string' ? input.title.trim() : '',
      authors,
      affiliation: String(input.affiliation || '').trim(),
      contactEmail: String(input.contactEmail || '').trim(),
      abstract: String(input.abstract || '').trim(),
      keywords
    }
  };
}

// Task: T024
function validateManuscriptSubmission(input) {
  const fieldValidation = validateSubmissionFields(input);
  const fileErrors = [];

  if (!input.file) {
    fileErrors.push('Manuscript file is required.');
  } else {
    const typeValidation = validateManuscriptFileType(input.file);
    if (!typeValidation.isValid) {
      fileErrors.push(typeValidation.message);
    }

    const sizeValidation = validateFileSize(input.file);
    if (!sizeValidation.isValid) {
      fileErrors.push(sizeValidation.message);
    }
  }

  return {
    isValid: fieldValidation.isValid && fileErrors.length === 0,
    fieldErrors: fieldValidation.errors,
    fileErrors,
    normalized: fieldValidation.normalized
  };
}

module.exports = {
  ALLOWED_FILE_TYPES,
  MAX_MANUSCRIPT_SIZE_BYTES,
  TITLE_MIN_LENGTH,
  TITLE_MAX_LENGTH,
  extractExtension,
  isBlank,
  isValidEmail,
  normalizeCsvToArray,
  validateFileSize,
  validateManuscriptFileType,
  validateManuscriptSubmission,
  validateSubmissionFields,
  validateTitleLength
};
