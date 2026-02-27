// Task: T004
function parseTimeslotRange(value) {
  const text = String(value || '').trim();
  const match = /^(\d{2}):(\d{2})\s*-\s*(\d{2}):(\d{2})$/.exec(text);
  if (!match) {
    return null;
  }

  const startMinutes = Number(match[1]) * 60 + Number(match[2]);
  const endMinutes = Number(match[3]) * 60 + Number(match[4]);
  if (endMinutes <= startMinutes) {
    return null;
  }

  return {
    startMinutes,
    endMinutes,
    label: `${match[1]}:${match[2]}-${match[3]}:${match[4]}`
  };
}

// Task: T004
function toMinutes(value) {
  if (!value) {
    return null;
  }

  const slot = parseTimeslotRange(value);
  if (slot) {
    return {
      startMinutes: slot.startMinutes,
      endMinutes: slot.endMinutes,
      label: slot.label
    };
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  const hours = parsed.getUTCHours();
  const minutes = parsed.getUTCMinutes();
  return hours * 60 + minutes;
}

// Task: T004
function getAssignmentWindow(assignment) {
  const startSource = assignment.startTime || assignment.timeslot;
  const endSource = assignment.endTime || assignment.timeslot;

  if (assignment.startTime || assignment.endTime) {
    const startMinutes = toMinutes(startSource);
    const endMinutes = toMinutes(endSource);

    if (!Number.isInteger(startMinutes) || !Number.isInteger(endMinutes) || endMinutes <= startMinutes) {
      return null;
    }

    const startHour = String(Math.floor(startMinutes / 60)).padStart(2, '0');
    const startMinute = String(startMinutes % 60).padStart(2, '0');
    const endHour = String(Math.floor(endMinutes / 60)).padStart(2, '0');
    const endMinute = String(endMinutes % 60).padStart(2, '0');

    return {
      startMinutes,
      endMinutes,
      label: `${startHour}:${startMinute}-${endHour}:${endMinute}`
    };
  }

  return parseTimeslotRange(assignment.timeslot);
}

// Task: T004
function applyChangeToAssignment(assignment, change) {
  const updated = { ...assignment };

  if (typeof change.newRoomId === 'string' && change.newRoomId.trim()) {
    updated.room = change.newRoomId.trim();
  }

  if (typeof change.newTimeslot === 'string' && change.newTimeslot.trim()) {
    updated.timeslot = change.newTimeslot.trim();
    delete updated.startTime;
    delete updated.endTime;
  }

  if (change.newStartTime) {
    updated.startTime = change.newStartTime;
  }

  if (change.newEndTime) {
    updated.endTime = change.newEndTime;
  }

  const window = getAssignmentWindow(updated);
  if (window) {
    updated.timeslot = window.label;
  }

  return updated;
}

// Task: T004
function validateScheduleEdits({ draftAssignments, changes }) {
  if (!Array.isArray(changes) || changes.length === 0) {
    return {
      isValid: false,
      errorType: 'invalid_request',
      message: 'At least one schedule edit is required.',
      conflicts: [],
      updatedAssignments: []
    };
  }

  const assignments = Array.isArray(draftAssignments) ? draftAssignments : [];
  const assignmentBySessionId = new Map(assignments.map((entry) => [entry.scheduleItemId, entry]));
  const seenSessionIds = new Set();
  const updatedAssignments = assignments.map((entry) => ({ ...entry }));
  const updatedBySessionId = new Map(updatedAssignments.map((entry) => [entry.scheduleItemId, entry]));

  for (const change of changes) {
    const sessionId = String(change && change.sessionId ? change.sessionId : '').trim();

    if (!sessionId) {
      return {
        isValid: false,
        errorType: 'invalid_request',
        message: 'Each change must include sessionId.',
        conflicts: [],
        updatedAssignments: []
      };
    }

    if (seenSessionIds.has(sessionId)) {
      return {
        isValid: false,
        errorType: 'invalid_request',
        message: `Duplicate change for session ${sessionId} is not allowed.`,
        conflicts: [],
        updatedAssignments: []
      };
    }

    seenSessionIds.add(sessionId);

    if (!assignmentBySessionId.has(sessionId)) {
      return {
        isValid: false,
        errorType: 'invalid_request',
        message: `Session ${sessionId} was not found in the draft schedule.`,
        conflicts: [],
        updatedAssignments: []
      };
    }

    const original = updatedBySessionId.get(sessionId);
    const updated = applyChangeToAssignment(original, change);

    if (!updated.room || !updated.timeslot || !getAssignmentWindow(updated)) {
      return {
        isValid: false,
        errorType: 'invalid_request',
        message: `Session ${sessionId} has an invalid room or timeslot.`,
        conflicts: [],
        updatedAssignments: []
      };
    }

    updatedBySessionId.set(sessionId, updated);
  }

  const finalizedAssignments = updatedAssignments.map((entry) => updatedBySessionId.get(entry.scheduleItemId) || entry);

  const conflicts = [];
  for (let i = 0; i < finalizedAssignments.length; i += 1) {
    for (let j = i + 1; j < finalizedAssignments.length; j += 1) {
      const first = finalizedAssignments[i];
      const second = finalizedAssignments[j];

      if (String(first.room) !== String(second.room)) {
        continue;
      }

      const firstWindow = getAssignmentWindow(first);
      const secondWindow = getAssignmentWindow(second);

      if (!firstWindow || !secondWindow) {
        continue;
      }

      const overlaps = firstWindow.startMinutes < secondWindow.endMinutes
        && secondWindow.startMinutes < firstWindow.endMinutes;

      if (overlaps) {
        conflicts.push({
          type: 'room_double_booking',
          room: first.room,
          sessionIds: [first.scheduleItemId, second.scheduleItemId],
          timeslots: [firstWindow.label, secondWindow.label]
        });
      }
    }
  }

  if (conflicts.length > 0) {
    return {
      isValid: false,
      errorType: 'conflict',
      message: 'Room and timeslot conflicts were detected.',
      conflicts,
      updatedAssignments: finalizedAssignments
    };
  }

  return {
    isValid: true,
    errorType: null,
    message: null,
    conflicts: [],
    updatedAssignments: finalizedAssignments
  };
}

module.exports = {
  validateScheduleEdits
};
