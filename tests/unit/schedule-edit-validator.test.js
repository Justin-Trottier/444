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
