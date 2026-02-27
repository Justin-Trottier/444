const { STORAGE_KEYS, getStorage } = require('../lib/storage');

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
}

module.exports = {
  ScheduleModel
};
