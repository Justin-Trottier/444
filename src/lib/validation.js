const MAX_MANUSCRIPT_SIZE_BYTES = 7 * 1024 * 1024;
const TITLE_MIN_LENGTH = 3;
const TITLE_MAX_LENGTH = 200;
// Task: T022
const REVIEW_COMMENT_MIN_LENGTH = 10;
// Task: T022
const REVIEW_COMMENT_MAX_LENGTH = 5000;
// Task: T022
const REVIEW_RECOMMENDATION_TYPES = Object.freeze(['Accept', 'Reject', 'Revise']);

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

// Task: T022
function validateReviewSubmission(input = {}) {
  const errors = [];
  const missingFields = [];
  const normalizedComments = typeof input.comments === 'string' ? input.comments.trim() : '';
  const normalizedRecommendation = typeof input.recommendation === 'string'
    ? input.recommendation.trim()
    : '';

  if (!normalizedComments) {
    missingFields.push('comments');
  }

  if (!normalizedRecommendation) {
    missingFields.push('recommendation');
  }

  if (
    normalizedComments
    && (
      normalizedComments.length < REVIEW_COMMENT_MIN_LENGTH
      || normalizedComments.length > REVIEW_COMMENT_MAX_LENGTH
    )
  ) {
    errors.push(
      `Comments must be between ${REVIEW_COMMENT_MIN_LENGTH} and ${REVIEW_COMMENT_MAX_LENGTH} characters.`
    );
  }

  if (normalizedRecommendation && !REVIEW_RECOMMENDATION_TYPES.includes(normalizedRecommendation)) {
    errors.push(`Recommendation must be one of: ${REVIEW_RECOMMENDATION_TYPES.join(', ')}.`);
  }

  if (missingFields.length > 0) {
    errors.unshift('All fields are required.');
  }

  return {
    isValid: errors.length === 0,
    errors,
    missingFields,
    normalized: {
      comments: normalizedComments,
      recommendation: normalizedRecommendation
    }
  };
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

// Task: T004
function validateDraftSubmission(input) {
  const errors = [];
  const normalized = {};

  const hasOwn = (key) => Object.prototype.hasOwnProperty.call(input, key);
  const rawValue = (key) => (hasOwn(key) ? input[key] : undefined);
  const hasEnteredText = (value) => typeof value === 'string' && value.length > 0;
  const addWhitespaceError = (fieldLabel) => {
    errors.push(`${fieldLabel} cannot be blank.`);
  };

  if (hasOwn('title')) {
    const value = rawValue('title');
    if (hasEnteredText(value)) {
      if (value.trim().length === 0) {
        addWhitespaceError('Title');
      } else {
        const titleValidation = validateTitleLength(value);
        if (!titleValidation.isValid) {
          errors.push(titleValidation.message);
        } else {
          normalized.title = value.trim();
        }
      }
    }
  }

  if (hasOwn('contactEmail')) {
    const value = rawValue('contactEmail');
    if (hasEnteredText(value)) {
      if (value.trim().length === 0) {
        addWhitespaceError('Contact email');
      } else if (!isValidEmail(value)) {
        errors.push('Invalid email address.');
      } else {
        normalized.contactEmail = value.trim();
      }
    }
  }

  if (hasOwn('affiliation')) {
    const value = rawValue('affiliation');
    if (hasEnteredText(value)) {
      if (value.trim().length === 0) {
        addWhitespaceError('Affiliation');
      } else {
        normalized.affiliation = value.trim();
      }
    }
  }

  if (hasOwn('abstract')) {
    const value = rawValue('abstract');
    if (hasEnteredText(value)) {
      if (value.trim().length === 0) {
        addWhitespaceError('Abstract');
      } else {
        normalized.abstract = value.trim();
      }
    }
  }

  if (hasOwn('authors')) {
    const value = rawValue('authors');
    if (hasEnteredText(value)) {
      if (value.trim().length === 0) {
        addWhitespaceError('Authors');
      } else {
        const authors = normalizeCsvToArray(value);
        if (authors.length === 0) {
          errors.push('Authors are invalid.');
        } else {
          normalized.authors = authors;
        }
      }
    }
  }

  if (hasOwn('keywords')) {
    const value = rawValue('keywords');
    if (hasEnteredText(value)) {
      if (value.trim().length === 0) {
        addWhitespaceError('Keywords');
      } else {
        const keywords = normalizeCsvToArray(value);
        if (keywords.length === 0) {
          errors.push('Keywords are invalid.');
        } else {
          normalized.keywords = keywords;
        }
      }
    }
  }

  if (input.file) {
    const typeValidation = validateManuscriptFileType(input.file);
    if (!typeValidation.isValid) {
      errors.push(typeValidation.message);
    }

    const sizeValidation = validateFileSize(input.file);
    if (!sizeValidation.isValid) {
      errors.push(sizeValidation.message);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    normalized
  };
}

module.exports = {
  ALLOWED_FILE_TYPES,
  MAX_MANUSCRIPT_SIZE_BYTES,
  TITLE_MIN_LENGTH,
  TITLE_MAX_LENGTH,
  REVIEW_COMMENT_MIN_LENGTH,
  REVIEW_COMMENT_MAX_LENGTH,
  REVIEW_RECOMMENDATION_TYPES,
  extractExtension,
  isBlank,
  isValidEmail,
  normalizeCsvToArray,
  validateFileSize,
  validateManuscriptFileType,
  validateManuscriptSubmission,
  validateDraftSubmission,
  validateReviewSubmission,
  validateSubmissionFields,
  validateTitleLength
};
