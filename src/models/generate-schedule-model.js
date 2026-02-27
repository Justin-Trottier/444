const { STORAGE_KEYS, getStorage } = require('../lib/storage');

// Task: T013
function renderScheduleHtml(assignments) {
  const safeAssignments = Array.isArray(assignments) ? assignments : [];
  const rows = safeAssignments.map((entry) => (
    `<tr><td>${entry.timeslot}</td><td>${entry.room}</td><td>${entry.submissionId}</td><td>${entry.title}</td><td>${entry.authors}</td></tr>`
  )).join('');

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Final Schedule</title></head><body><table><thead><tr><th>Time</th><th>Room</th><th>Submission</th><th>Title</th><th>Authors</th></tr></thead><tbody>${rows}</tbody></table></body></html>`;
}

class ScheduleModel {
  // Task: T005
  constructor(storage = getStorage()) {
    this.storage = storage;
  }

  // Task: T013
  listAcceptedManuscripts() {
    const manuscripts = this.storage.readJson(STORAGE_KEYS.MANUSCRIPTS, []);
    return manuscripts.filter((entry) => entry.status === 'accepted');
  }

  // Task: T013
  createGenerationRequest({ adminId, acceptedPaperCount }) {
    const now = Date.now();
    const requests = this.storage.readJson(STORAGE_KEYS.SCHEDULE_REQUESTS, []);
    const request = {
      requestId: `sched_req_${now}_${Math.random().toString(16).slice(2, 10)}`,
      adminId,
      requestedAt: new Date(now).toISOString(),
      acceptedPaperCount,
      generationStatus: 'pending',
      failureReason: null
    };

    requests.push(request);
    this.storage.writeJson(STORAGE_KEYS.SCHEDULE_REQUESTS, requests);
    return request;
  }

  // Task: T013
  finalizeGenerationRequest({ requestId, generationStatus, failureReason = null }) {
    const requests = this.storage.readJson(STORAGE_KEYS.SCHEDULE_REQUESTS, []);
    const index = requests.findIndex((entry) => entry.requestId === requestId);

    if (index === -1) {
      return null;
    }

    const updated = {
      ...requests[index],
      generationStatus,
      failureReason
    };

    requests[index] = updated;
    this.storage.writeJson(STORAGE_KEYS.SCHEDULE_REQUESTS, requests);
    return updated;
  }

  // Task: T013
  saveGeneratedSchedule({ requestId, conferenceId, assignments, htmlContent }) {
    const now = Date.now();
    const schedules = this.storage.readJson(STORAGE_KEYS.GENERATED_SCHEDULES, []);
    const schedule = {
      scheduleId: `schedule_${now}_${Math.random().toString(16).slice(2, 10)}`,
      requestId,
      conferenceId,
      htmlContent,
      sessionCount: assignments.length,
      generatedAt: new Date(now).toISOString(),
      assignments
    };

    schedules.push(schedule);
    this.storage.writeJson(STORAGE_KEYS.GENERATED_SCHEDULES, schedules);
    return schedule;
  }

  // Task: T013
  recordNotificationDispatches({ requestId, authorIds, outcome }) {
    const now = Date.now();
    const existing = this.storage.readJson(STORAGE_KEYS.SCHEDULE_DISPATCHES, []);

    const newDispatches = authorIds.map((authorId, index) => ({
      dispatchId: `dispatch_${now}_${index}_${Math.random().toString(16).slice(2, 8)}`,
      requestId,
      authorId,
      deliveryStatus: outcome === 'success' ? 'sent' : 'skipped',
      sentAt: outcome === 'success' ? new Date(now).toISOString() : null,
      errorMessage: null
    }));

    this.storage.writeJson(STORAGE_KEYS.SCHEDULE_DISPATCHES, existing.concat(newDispatches));
    return newDispatches;
  }

  // Task: T013
  listLatestGeneratedSchedule() {
    const schedules = this.storage.readJson(STORAGE_KEYS.GENERATED_SCHEDULES, []);
    return schedules[schedules.length - 1] || null;
  }

  // Task: T013
  loadDraftSchedule({ scheduleId } = {}) {
    const schedules = this.storage.readJson(STORAGE_KEYS.GENERATED_SCHEDULES, []);
    if (!schedules.length) {
      return null;
    }

    if (!scheduleId) {
      return schedules[schedules.length - 1];
    }

    return schedules.find((entry) => entry.scheduleId === scheduleId) || null;
  }

  // Task: T013
  createScheduleEditRequest({ editorId, scheduleId, proposedChanges, validationStatus, validationMessage }) {
    const now = Date.now();
    const requests = this.storage.readJson(STORAGE_KEYS.SCHEDULE_EDIT_REQUESTS, []);
    const request = {
      editRequestId: `sched_edit_${now}_${Math.random().toString(16).slice(2, 10)}`,
      editorId,
      scheduleId,
      submittedAt: new Date(now).toISOString(),
      proposedChanges: Array.isArray(proposedChanges) ? proposedChanges : [],
      validationStatus,
      validationMessage: validationMessage || null
    };

    requests.push(request);
    this.storage.writeJson(STORAGE_KEYS.SCHEDULE_EDIT_REQUESTS, requests);
    return request;
  }

  // Task: T013
  updateDraftAssignments({ scheduleId, assignments }) {
    const schedules = this.storage.readJson(STORAGE_KEYS.GENERATED_SCHEDULES, []);
    const index = schedules.findIndex((entry) => entry.scheduleId === scheduleId);

    if (index === -1) {
      return null;
    }

    const updated = {
      ...schedules[index],
      assignments,
      htmlContent: renderScheduleHtml(assignments),
      updatedAt: new Date().toISOString()
    };

    schedules[index] = updated;
    this.storage.writeJson(STORAGE_KEYS.GENERATED_SCHEDULES, schedules);
    return updated;
  }

  // Task: T022
  saveFinalScheduleVersion({ scheduleId, assignments, editorId, publish = true }) {
    const now = Date.now();
    const finals = this.storage.readJson(STORAGE_KEYS.FINAL_SCHEDULE_VERSIONS, []);
    const existingCount = finals.filter((entry) => entry.scheduleId === scheduleId).length;
    const version = {
      finalScheduleId: `final_schedule_${now}_${Math.random().toString(16).slice(2, 10)}`,
      scheduleId,
      versionNumber: existingCount + 1,
      htmlContent: renderScheduleHtml(assignments),
      assignments,
      isPublished: Boolean(publish),
      publishedAt: publish ? new Date(now).toISOString() : null,
      createdBy: editorId,
      createdAt: new Date(now).toISOString()
    };

    finals.push(version);
    this.storage.writeJson(STORAGE_KEYS.FINAL_SCHEDULE_VERSIONS, finals);
    this.updateDraftAssignments({ scheduleId, assignments });

    if (publish) {
      this.storage.writeJson(STORAGE_KEYS.PUBLISHED_SCHEDULE, {
        finalScheduleId: version.finalScheduleId,
        scheduleId: version.scheduleId,
        htmlContent: version.htmlContent,
        publishedAt: version.publishedAt
      });
    }

    return version;
  }
}

module.exports = {
  ScheduleModel
};
