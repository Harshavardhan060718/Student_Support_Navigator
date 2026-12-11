import { useCallback, useMemo, useState } from "react";
import initialRequests from "../data/mockRequests";
import { buildActivityLog, calculateStats } from "../utils/requestStats";

let liveEventCounter = 0;

function createEvent(type, actor, extra = {}, offsetMs = 0) {
  liveEventCounter += 1;
  return {
    id: `EVT-LIVE-${liveEventCounter}`,
    type,
    actor,
    actorRole: "staff",
    timestamp: new Date(Date.now() + offsetMs).toISOString(),
    ...extra,
  };
}

/**
 * Single source of truth for request data in the Staff Dashboard.
 *
 * It exposes the same operations a backend service would offer, so the
 * Supabase integration can later replace the bodies of these functions
 * without touching any page or component.
 */
export function useRequests() {
  const [requests, setRequests] = useState(initialRequests);

  const updateRequest = useCallback((id, updater) => {
    setRequests((current) =>
      current.map((request) => (request.id === id ? updater(request) : request)),
    );
  }, []);

  const acknowledgeRequest = useCallback(
    (id, actor) => {
      const event = createEvent("acknowledged", actor);
      updateRequest(id, (request) =>
        request.acknowledged
          ? request
          : { ...request, acknowledged: true, timeline: [...request.timeline, event] },
      );
    },
    [updateRequest],
  );

  const assignDepartment = useCallback(
    (id, department, actor) => {
      const departmentEvent = createEvent("department_assigned", actor, { detail: department });
      const statusEvent = createEvent(
        "status_changed",
        actor,
        { fromStatus: "Submitted", toStatus: "Assigned" },
        1,
      );

      updateRequest(id, (request) => {
        if (request.assignedDepartment === department) return request;

        const events = [departmentEvent];
        let status = request.status;

        // Routing a brand-new request to a department moves it to "Assigned".
        if (request.status === "Submitted") {
          events.push(statusEvent);
          status = "Assigned";
        }

        return {
          ...request,
          assignedDepartment: department,
          status,
          timeline: [...request.timeline, ...events],
        };
      });
    },
    [updateRequest],
  );

  const assignStaff = useCallback(
    (id, staffName, actor) => {
      const event = createEvent("staff_assigned", actor, { detail: staffName });
      updateRequest(id, (request) =>
        request.assignedStaff === staffName
          ? request
          : { ...request, assignedStaff: staffName, timeline: [...request.timeline, event] },
      );
    },
    [updateRequest],
  );

  const updateStatus = useCallback(
    (id, newStatus, actor) => {
      updateRequest(id, (request) => {
        if (request.status === newStatus) return request;

        const event = createEvent(newStatus === "Resolved" ? "resolved" : "status_changed", actor, {
          fromStatus: request.status,
          toStatus: newStatus,
        });

        return { ...request, status: newStatus, timeline: [...request.timeline, event] };
      });
    },
    [updateRequest],
  );

  const stats = useMemo(() => calculateStats(requests), [requests]);
  const activityLog = useMemo(() => buildActivityLog(requests), [requests]);

  return {
    requests,
    stats,
    activityLog,
    acknowledgeRequest,
    assignDepartment,
    assignStaff,
    updateStatus,
  };
}
