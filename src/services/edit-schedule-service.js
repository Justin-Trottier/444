const { validateScheduleEdits } = require('../lib/schedule-edit-validator');
const { ScheduleModel } = require('../models/generate-schedule-model');

class EditScheduleService {
  // Task: T006
  constructor({ scheduleModel } = {}) {
    this.scheduleModel = scheduleModel || new ScheduleModel();
  }

  // Task: T014
  getDraft({ scheduleId }) {
    const draftSchedule = this.scheduleModel.loadDraftSchedule({ scheduleId });
    if (!draftSchedule) {
      return {
        ok: false,
        statusCode: 404,
        body: {
          error: 'draft_schedule_not_found',
          message: 'Draft schedule was not found.'
        }
      };
    }

    return {
      ok: true,
      statusCode: 200,
      body: {
        scheduleId: draftSchedule.scheduleId,
        assignments: draftSchedule.assignments,
        generatedAt: draftSchedule.generatedAt
      }
    };
  }

  // Task: T014
  saveFinal({ scheduleId, changes, editorUserId, publish = true }) {
    const draftSchedule = this.scheduleModel.loadDraftSchedule({ scheduleId });
    if (!draftSchedule) {
      return {
        ok: false,
        statusCode: 404,
        body: {
          error: 'draft_schedule_not_found',
          message: 'Draft schedule was not found.'
        }
      };
    }

    const validation = validateScheduleEdits({
      draftAssignments: draftSchedule.assignments,
      changes
    });

    this.scheduleModel.createScheduleEditRequest({
      editorId: editorUserId,
      scheduleId: draftSchedule.scheduleId,
      proposedChanges: Array.isArray(changes) ? changes : [],
      validationStatus: validation.isValid ? 'valid' : (validation.errorType === 'conflict' ? 'conflict' : 'invalid'),
      validationMessage: validation.message
    });

    if (!validation.isValid) {
      return {
        ok: false,
        statusCode: validation.errorType === 'conflict' ? 409 : 400,
        body: {
          error: validation.errorType,
          message: validation.message,
          conflicts: validation.conflicts
        }
      };
    }

    const finalVersion = this.scheduleModel.saveFinalScheduleVersion({
      scheduleId: draftSchedule.scheduleId,
      assignments: validation.updatedAssignments,
      editorId: editorUserId,
      publish
    });

    return {
      ok: true,
      statusCode: 200,
      body: {
        finalScheduleId: finalVersion.finalScheduleId,
        scheduleId: draftSchedule.scheduleId,
        status: 'success',
        published: finalVersion.isPublished,
        versionNumber: finalVersion.versionNumber
      }
    };
  }
}

module.exports = {
  EditScheduleService
};
