// Task: T004
const DEFAULT_ROOMS = Object.freeze(['Room A', 'Room B', 'Room C']);
// Task: T004
const DEFAULT_TIMESLOTS = Object.freeze(['09:00-09:30', '09:30-10:00', '10:15-10:45', '10:45-11:15']);

// Task: T004
function renderScheduleHtml(assignments) {
  const rows = assignments.map((entry) => (
    `<tr><td>${entry.timeslot}</td><td>${entry.room}</td><td>${entry.submissionId}</td><td>${entry.title}</td><td>${entry.authors}</td></tr>`
  )).join('');

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Draft Schedule</title></head><body><table><thead><tr><th>Time</th><th>Room</th><th>Submission</th><th>Title</th><th>Authors</th></tr></thead><tbody>${rows}</tbody></table></body></html>`;
}

// Task: T004
function runScheduleAlgorithm({ acceptedManuscripts, rooms = DEFAULT_ROOMS, timeslots = DEFAULT_TIMESLOTS } = {}) {
  const safeAccepted = Array.isArray(acceptedManuscripts) ? acceptedManuscripts : [];

  if (safeAccepted.length === 0) {
    return {
      status: 'empty',
      assignments: [],
      htmlContent: '',
      failureReason: 'no_accepted_papers'
    };
  }

  const capacity = rooms.length * timeslots.length;
  if (safeAccepted.length > capacity) {
    return {
      status: 'conflict',
      assignments: [],
      htmlContent: '',
      failureReason: 'scheduling_conflict'
    };
  }

  const assignments = safeAccepted.map((manuscript, index) => {
    const timeslot = timeslots[Math.floor(index / rooms.length)];
    const room = rooms[index % rooms.length];

    return {
      scheduleItemId: `slot_${index + 1}`,
      submissionId: manuscript.submissionId,
      title: manuscript.title,
      authors: manuscript.authors,
      authorUserId: manuscript.authorUserId,
      timeslot,
      room
    };
  });

  return {
    status: 'success',
    assignments,
    htmlContent: renderScheduleHtml(assignments),
    failureReason: null
  };
}

module.exports = {
  runScheduleAlgorithm
};
