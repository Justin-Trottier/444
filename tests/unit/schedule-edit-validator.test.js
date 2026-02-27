const test = require('node:test');
const assert = require('node:assert/strict');

const { validateScheduleEdits } = require('../../src/lib/schedule-edit-validator');

// Task: T012
function buildDraftAssignments() {
  return [
    {
      scheduleItemId: 'slot_1',
      submissionId: 'sub-1',
      title: 'Paper 1',
      authors: 'Author 1',
      room: 'Room A',
      timeslot: '09:00-09:30'
    },
    {
      scheduleItemId: 'slot_2',
      submissionId: 'sub-2',
      title: 'Paper 2',
      authors: 'Author 2',
      room: 'Room B',
      timeslot: '09:00-09:30'
    }
  ];
}

// Task: T012
test('T012: valid schedule edits return updated assignments without conflicts', () => {
  const result = validateScheduleEdits({
    draftAssignments: buildDraftAssignments(),
    changes: [{ sessionId: 'slot_2', newRoomId: 'Room C', newTimeslot: '09:30-10:00' }]
  });

  assert.equal(result.isValid, true);
  assert.equal(result.conflicts.length, 0);
  assert.equal(result.updatedAssignments[1].room, 'Room C');
  assert.equal(result.updatedAssignments[1].timeslot, '09:30-10:00');
});

// Task: T012
test('T012: room double-booking conflict is rejected', () => {
  const result = validateScheduleEdits({
    draftAssignments: buildDraftAssignments(),
    changes: [{ sessionId: 'slot_2', newRoomId: 'Room A', newTimeslot: '09:00-09:30' }]
  });

  assert.equal(result.isValid, false);
  assert.equal(result.errorType, 'conflict');
  assert.equal(result.conflicts.length, 1);
  assert.equal(result.conflicts[0].type, 'room_double_booking');
});

// Task: T012
test('T012: invalid session edit payload is rejected', () => {
  const result = validateScheduleEdits({
    draftAssignments: buildDraftAssignments(),
    changes: [{ sessionId: 'missing-slot', newRoomId: 'Room C' }]
  });

  assert.equal(result.isValid, false);
  assert.equal(result.errorType, 'invalid_request');
});

test('T012: rejects empty changes payload', () => {
  const result = validateScheduleEdits({
    draftAssignments: buildDraftAssignments(),
    changes: []
  });

  assert.equal(result.isValid, false);
  assert.equal(result.message, 'At least one schedule edit is required.');
});

test('T012: rejects change without session id', () => {
  const result = validateScheduleEdits({
    draftAssignments: buildDraftAssignments(),
    changes: [{ sessionId: '   ', newRoomId: 'Room C' }]
  });

  assert.equal(result.isValid, false);
  assert.equal(result.message, 'Each change must include sessionId.');
});

test('T012: rejects duplicate changes for same session', () => {
  const result = validateScheduleEdits({
    draftAssignments: buildDraftAssignments(),
    changes: [
      { sessionId: 'slot_1', newRoomId: 'Room C' },
      { sessionId: 'slot_1', newTimeslot: '09:30-10:00' }
    ]
  });

  assert.equal(result.isValid, false);
  assert.equal(result.message, 'Duplicate change for session slot_1 is not allowed.');
});

test('T012: rejects invalid room/timeslot after applying change', () => {
  const result = validateScheduleEdits({
    draftAssignments: buildDraftAssignments(),
    changes: [{ sessionId: 'slot_2', newStartTime: '2026-02-27T10:30:00Z', newEndTime: '2026-02-27T10:00:00Z' }]
  });

  assert.equal(result.isValid, false);
  assert.equal(result.message, 'Session slot_2 has an invalid room or timeslot.');
});

test('T012: supports start/end time edits and normalizes generated timeslot label', () => {
  const result = validateScheduleEdits({
    draftAssignments: buildDraftAssignments(),
    changes: [{ sessionId: 'slot_1', newStartTime: '2026-02-27T11:00:00Z', newEndTime: '2026-02-27T11:30:00Z' }]
  });

  assert.equal(result.isValid, true);
  assert.equal(result.updatedAssignments[0].timeslot, '11:00-11:30');
});

test('T012: rejects timeslot ranges where end is not after start', () => {
  const result = validateScheduleEdits({
    draftAssignments: buildDraftAssignments(),
    changes: [{ sessionId: 'slot_1', newTimeslot: '10:00-09:00' }]
  });

  assert.equal(result.isValid, false);
  assert.equal(result.errorType, 'invalid_request');
});

test('T012: rejects invalid date start/end values', () => {
  const result = validateScheduleEdits({
    draftAssignments: buildDraftAssignments(),
    changes: [{ sessionId: 'slot_1', newStartTime: 'not-a-date', newEndTime: '2026-02-27T12:00:00Z' }]
  });

  assert.equal(result.isValid, false);
  assert.equal(result.errorType, 'invalid_request');
});

test('T012: conflict scan skips entries with invalid untouched windows', () => {
  const draftAssignments = buildDraftAssignments();
  draftAssignments[0].timeslot = 'bad-slot';
  draftAssignments[0].room = 'Room A';
  draftAssignments[1].room = 'Room A';

  const result = validateScheduleEdits({
    draftAssignments,
    changes: [{ sessionId: 'slot_2', newTimeslot: '09:30-10:00' }]
  });

  assert.equal(result.isValid, true);
});

test('T012: rejects edits when assignment has partial start/end time data', () => {
  const draftAssignments = [
    {
      scheduleItemId: 'slot_partial',
      submissionId: 'sub-p',
      title: 'Paper P',
      authors: 'Author P',
      room: 'Room P',
      startTime: '2026-02-27T10:00:00Z',
      endTime: null,
      timeslot: null
    }
  ];

  const result = validateScheduleEdits({
    draftAssignments,
    changes: [{ sessionId: 'slot_partial', newRoomId: 'Room Q' }]
  });

  assert.equal(result.isValid, false);
  assert.equal(result.errorType, 'invalid_request');
});

test('T012: rejects HH:MM-HH:MM values when passed into start/end datetime fields', () => {
  const result = validateScheduleEdits({
    draftAssignments: buildDraftAssignments(),
    changes: [{ sessionId: 'slot_1', newStartTime: '10:00-10:30', newEndTime: '10:30-11:00' }]
  });

  assert.equal(result.isValid, false);
  assert.equal(result.errorType, 'invalid_request');
});

test('T012: handles null change objects defensively', () => {
  const result = validateScheduleEdits({
    draftAssignments: buildDraftAssignments(),
    changes: [null]
  });

  assert.equal(result.isValid, false);
  assert.equal(result.message, 'Each change must include sessionId.');
});

test('T012: supports draftAssignments omitted (defaults to empty list)', () => {
  const result = validateScheduleEdits({
    changes: [{ sessionId: 'slot_1', newRoomId: 'Room Z' }]
  });

  assert.equal(result.isValid, false);
  assert.equal(result.message, 'Session slot_1 was not found in the draft schedule.');
});

test('T012: toMinutes branch accepts datetime-like values and normalizes labels', () => {
  const draft = [
    {
      scheduleItemId: 'slot_1',
      submissionId: 'sub-1',
      title: 'Paper 1',
      authors: 'Author 1',
      room: 'Room A',
      startTime: '2026-02-27T09:00:00Z',
      endTime: '2026-02-27T09:30:00Z'
    }
  ];

  const result = validateScheduleEdits({
    draftAssignments: draft,
    changes: [{ sessionId: 'slot_1', newRoomId: 'Room B' }]
  });

  assert.equal(result.isValid, true);
  assert.equal(result.updatedAssignments[0].timeslot, '09:00-09:30');
});
