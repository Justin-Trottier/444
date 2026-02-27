const { ManuscriptModel } = require('./manuscript-model');
const { SubmitReviewModel } = require('./submit-review-model');

class MakeDecisionModel {
  // Task: T005
  constructor({ manuscriptModel, submitReviewModel } = {}) {
    this.manuscriptModel = manuscriptModel || new ManuscriptModel();
    this.submitReviewModel = submitReviewModel || new SubmitReviewModel();
  }

  // Task: T013
  findManuscriptWithReviews(submissionId) {
    const manuscript = this.manuscriptModel.findBySubmissionId(submissionId);
    if (!manuscript) {
      return null;
    }

    const reviews = this.submitReviewModel.listBySubmissionId(submissionId);
    return {
      manuscript,
      reviews
    };
  }

  // Task: T013
  saveDecision({ submissionId, editorUserId, decision }) {
    return this.manuscriptModel.transitionToFinalDecision({
      submissionId,
      editorUserId,
      decision
    });
  }
}

module.exports = {
  MakeDecisionModel
};
