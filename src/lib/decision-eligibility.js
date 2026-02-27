// Task: T004
const REQUIRED_REVIEW_COUNT = 3;

// Task: T004
function getCompletedReviewCount(reviews = []) {
  return reviews.length;
}

// Task: T004
function getDecisionReadiness(reviews = []) {
  const completedReviewCount = getCompletedReviewCount(reviews);
  return {
    requiredReviewCount: REQUIRED_REVIEW_COUNT,
    completedReviewCount,
    isDecisionReady: completedReviewCount >= REQUIRED_REVIEW_COUNT
  };
}

module.exports = {
  REQUIRED_REVIEW_COUNT,
  getCompletedReviewCount,
  getDecisionReadiness
};
