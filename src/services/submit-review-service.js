const { validateReviewSubmission } = require('../lib/validation');
const { SubmitReviewModel } = require('../models/submit-review-model');

class SubmitReviewService {
  // Task: T006
  constructor({ submitReviewModel } = {}) {
    this.submitReviewModel = submitReviewModel || new SubmitReviewModel();
  }

  // Task: T014
  submit({ submissionId, refereeUserId, comments, recommendation }) {
    const validation = validateReviewSubmission({ comments, recommendation });
    if (!validation.isValid) {
      return {
        ok: false,
        statusCode: 422,
        body: {
          error: 'validation_error',
          message: validation.errors[0] || 'Review submission has invalid fields.',
          details: validation.errors,
          missingFields: validation.missingFields
        }
      };
    }

    const created = this.submitReviewModel.createReview({
      submissionId,
      refereeUserId,
      comments: validation.normalized.comments,
      recommendation: validation.normalized.recommendation
    });

    if (!created.ok) {
      return {
        ok: false,
        statusCode: 409,
        body: {
          error: 'duplicate_submission',
          message: 'A finalized review already exists for this assignment.'
        }
      };
    }

    return {
      ok: true,
      statusCode: 201,
      body: {
        status: 'success',
        message: 'Review submitted successfully.',
        reviewSubmissionId: created.review.reviewSubmissionId,
        submissionId: created.review.submissionId,
        recommendation: created.review.recommendation,
        editorDeliveryStatus: created.review.editorDeliveryStatus,
        submittedAt: created.review.submittedAt
      }
    };
  }
}

module.exports = {
  SubmitReviewService
};
