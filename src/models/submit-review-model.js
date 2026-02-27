const { STORAGE_KEYS, getStorage } = require('../lib/storage');

class SubmitReviewModel {
  // Task: T005
  constructor(storage = getStorage()) {
    this.storage = storage;
  }

  // Task: T013
  getAll() {
    return this.storage.readJson(STORAGE_KEYS.REVIEWS, []);
  }

  // Task: T013
  saveAll(reviews) {
    this.storage.writeJson(STORAGE_KEYS.REVIEWS, reviews);
  }

  // Task: T026
  findBySubmissionAndReferee(submissionId, refereeUserId) {
    return this.getAll().find((review) => (
      review.submissionId === submissionId
      && review.refereeUserId === refereeUserId
    )) || null;
  }

  // Task: T013
  listBySubmissionId(submissionId) {
    return this.getAll().filter((review) => review.submissionId === submissionId);
  }

  // Task: T013
  createReview({ submissionId, refereeUserId, comments, recommendation }) {
    if (this.findBySubmissionAndReferee(submissionId, refereeUserId)) {
      return {
        ok: false,
        error: 'duplicate_submission'
      };
    }

    const now = Date.now();
    const submittedAt = new Date(now).toISOString();
    const review = {
      reviewSubmissionId: `rev_${now}_${Math.random().toString(16).slice(2, 10)}`,
      submissionId,
      refereeUserId,
      comments,
      recommendation,
      editorDeliveryStatus: 'visible',
      submittedAt
    };

    const reviews = this.getAll();
    reviews.push(review);
    this.saveAll(reviews);

    return {
      ok: true,
      review
    };
  }
}

module.exports = {
  SubmitReviewModel
};
