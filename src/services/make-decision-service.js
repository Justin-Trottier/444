const { getDecisionReadiness } = require('../lib/decision-eligibility');
const { MakeDecisionModel } = require('../models/make-decision-model');

class MakeDecisionService {
  // Task: T006
  constructor({ makeDecisionModel } = {}) {
    this.makeDecisionModel = makeDecisionModel || new MakeDecisionModel();
  }

  // Task: T014
  getDecisionContext({ submissionId }) {
    const record = this.makeDecisionModel.findManuscriptWithReviews(submissionId);
    if (!record) {
      return {
        ok: false,
        statusCode: 404,
        body: {
          error: 'manuscript_not_found',
          message: 'Manuscript was not found.'
        }
      };
    }

    const readiness = getDecisionReadiness(record.reviews);
    return {
      ok: true,
      statusCode: 200,
      body: {
        manuscript: record.manuscript,
        reviews: record.reviews,
        reviewCompletion: readiness
      }
    };
  }

  // Task: T014
  submitDecision({ submissionId, editorUserId, decision }) {
    const record = this.makeDecisionModel.findManuscriptWithReviews(submissionId);
    if (!record) {
      return {
        ok: false,
        statusCode: 404,
        body: {
          error: 'manuscript_not_found',
          message: 'Manuscript was not found.'
        }
      };
    }

    const readiness = getDecisionReadiness(record.reviews);
    if (!readiness.isDecisionReady) {
      return {
        ok: false,
        statusCode: 409,
        body: {
          error: 'reviews_incomplete',
          message: `All ${readiness.requiredReviewCount} reviews are required before a final decision.`,
          reviewCompletion: readiness
        }
      };
    }

    const updated = this.makeDecisionModel.saveDecision({
      submissionId,
      editorUserId,
      decision
    });

    if (!updated.ok) {
      if (updated.error === 'invalid_decision') {
        return {
          ok: false,
          statusCode: 422,
          body: {
            error: 'invalid_decision',
            message: 'Decision must be accept or reject.'
          }
        };
      }

      if (updated.error === 'decision_already_finalized') {
        return {
          ok: false,
          statusCode: 409,
          body: {
            error: 'decision_already_finalized',
            message: 'Final decision is already recorded for this manuscript.'
          }
        };
      }

      return {
        ok: false,
        statusCode: 409,
        body: {
          error: updated.error,
          message: 'Manuscript is not in a decidable state.'
        }
      };
    }

    return {
      ok: true,
      statusCode: 200,
      body: {
        status: 'success',
        message: `Final decision recorded as ${updated.manuscript.status}.`,
        submissionId: updated.manuscript.submissionId,
        finalStatus: updated.manuscript.status,
        decidedAt: updated.manuscript.decidedAt,
        decisionByEditorId: updated.manuscript.decisionByEditorId
      }
    };
  }
}

module.exports = {
  MakeDecisionService
};
