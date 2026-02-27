const test = require('node:test');
const assert = require('node:assert/strict');

const { runScheduleAlgorithm } = require('../../src/lib/schedule-algorithm-runner');

// Task: T012
test('T012: algorithm returns success and assignments for accepted manuscripts', () => {
  const result = runScheduleAlgorithm({
    acceptedManuscripts: [
      { submissionId: 'sub-1', title: 'Paper One', authors: 'Author One', authorUserId: 'author-1' },
      { submissionId: 'sub-2', title: 'Paper Two', authors: 'Author Two', authorUserId: 'author-2' }
    ],
    rooms: ['Room A'],
    timeslots: ['09:00-09:30', '09:30-10:00']
  });

  assert.equal(result.status, 'success');
  assert.equal(result.assignments.length, 2);
  assert.ok(result.htmlContent.includes('<table>'));
});

// Task: T021
test('T021: algorithm returns empty result when no accepted manuscripts exist', () => {
  const result = runScheduleAlgorithm({ acceptedManuscripts: [] });

  assert.equal(result.status, 'empty');
  assert.equal(result.assignments.length, 0);
  assert.equal(result.failureReason, 'no_accepted_papers');
});

// Task: T029
test('T029: algorithm returns conflict when accepted manuscripts exceed capacity', () => {
  const result = runScheduleAlgorithm({
    acceptedManuscripts: [
      { submissionId: 'sub-1', title: 'P1', authors: 'A1' },
      { submissionId: 'sub-2', title: 'P2', authors: 'A2' },
      { submissionId: 'sub-3', title: 'P3', authors: 'A3' }
    ],
    rooms: ['Room A'],
    timeslots: ['09:00-09:30', '09:30-10:00']
  });

  assert.equal(result.status, 'conflict');
  assert.equal(result.failureReason, 'scheduling_conflict');
});
