// Every number on the dashboard is derived from the request list.
export function calculateStats(requests) {
  const count = (status) => requests.filter((request) => request.status === status).length;

  const submitted = count("Submitted");
  const assigned = count("Assigned");
  const inProgress = count("In Progress");
  const resolved = count("Resolved");

  return {
    total: requests.length,
    submitted,
    assigned,
    // "Pending" = still waiting for work to start (Submitted + Assigned).
    pending: submitted + assigned,
    inProgress,
    resolved,
    unacknowledged: requests.filter((request) => !request.acknowledged).length,
    highUrgencyOpen: requests.filter(
      (request) => request.urgency === "High" && request.status !== "Resolved",
    ).length,
    categoryCount: new Set(requests.map((request) => request.category)).size,
  };
}

// Flattens every request's timeline into one newest-first activity log.
export function buildActivityLog(requests) {
  return requests
    .flatMap((request) =>
      request.timeline.map((event) => ({
        ...event,
        requestId: request.id,
        studentName: request.studentName,
        subject: request.subject,
      })),
    )
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}
