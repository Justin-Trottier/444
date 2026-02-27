const { runScheduleAlgorithm } = require('../lib/schedule-algorithm-runner');
const { ScheduleModel } = require('../models/generate-schedule-model');

class GenerateScheduleService {
  // Task: T006
  constructor({ scheduleModel } = {}) {
    this.scheduleModel = scheduleModel || new ScheduleModel();
  }

  // Task: T014
  generate({ conferenceId, adminId }) {
    const acceptedManuscripts = this.scheduleModel.listAcceptedManuscripts();
    const request = this.scheduleModel.createGenerationRequest({
      adminId,
      acceptedPaperCount: acceptedManuscripts.length
    });

    const result = runScheduleAlgorithm({ acceptedManuscripts });

    if (result.status === 'empty') {
      this.scheduleModel.finalizeGenerationRequest({
        requestId: request.requestId,
        generationStatus: 'empty',
        failureReason: result.failureReason
      });

      return {
        ok: false,
        statusCode: 204,
        body: {
          requestId: request.requestId,
          status: 'empty',
          message: 'No accepted papers are available for scheduling.'
        }
      };
    }

    if (result.status === 'conflict') {
      this.scheduleModel.finalizeGenerationRequest({
        requestId: request.requestId,
        generationStatus: 'conflict',
        failureReason: result.failureReason
      });

      const authorIds = [...new Set(acceptedManuscripts.map((entry) => entry.authorUserId).filter(Boolean))];
      this.scheduleModel.recordNotificationDispatches({
        requestId: request.requestId,
        authorIds,
        outcome: 'conflict'
      });

      return {
        ok: false,
        statusCode: 409,
        body: {
          requestId: request.requestId,
          error: 'scheduling_conflict',
          message: 'Algorithm X could not assign all accepted papers to available room and time slots.'
        }
      };
    }

    const schedule = this.scheduleModel.saveGeneratedSchedule({
      requestId: request.requestId,
      conferenceId,
      assignments: result.assignments,
      htmlContent: result.htmlContent
    });

    this.scheduleModel.finalizeGenerationRequest({
      requestId: request.requestId,
      generationStatus: 'success'
    });

    const authorIds = [...new Set(acceptedManuscripts.map((entry) => entry.authorUserId).filter(Boolean))];
    const dispatches = this.scheduleModel.recordNotificationDispatches({
      requestId: request.requestId,
      authorIds,
      outcome: 'success'
    });

    return {
      ok: true,
      statusCode: 200,
      body: {
        requestId: request.requestId,
        status: 'success',
        htmlSchedule: schedule.htmlContent,
        assignments: schedule.assignments,
        notificationCount: dispatches.length
      }
    };
  }
}

module.exports = {
  GenerateScheduleService
};
