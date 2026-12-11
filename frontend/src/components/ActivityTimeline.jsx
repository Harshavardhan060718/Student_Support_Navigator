import {
  Building2,
  CheckCheck,
  CheckCircle2,
  FilePlus2,
  RefreshCw,
  UserCheck,
} from "lucide-react";
import { ACTION_TYPES } from "../data/referenceData";
import { formatDateTime } from "../utils/format";
import { StatusBadge } from "./StatusBadge";

const EVENT_ICONS = {
  submitted: FilePlus2,
  acknowledged: CheckCheck,
  department_assigned: Building2,
  staff_assigned: UserCheck,
  status_changed: RefreshCw,
  resolved: CheckCircle2,
};

function EventDetail({ event }) {
  if (event.fromStatus && event.toStatus) {
    return (
      <div className="mt-1.5 flex flex-wrap items-center gap-2">
        <StatusBadge status={event.fromStatus} />
        <span aria-label="changed to" className="text-ink/50">→</span>
        <StatusBadge status={event.toStatus} />
      </div>
    );
  }
  if (event.detail) {
    return <p className="mt-0.5 text-sm text-ink/70">{event.detail}</p>;
  }
  return null;
}

/**
 * Vertical timeline used on the request page and the activity history page.
 * Events are rendered in the order given. Pass `onViewRequest` to show the
 * request reference above each event (history view).
 */
function ActivityTimeline({ events, onViewRequest }) {
  return (
    <ol>
      {events.map((event, index) => {
        const Icon = EVENT_ICONS[event.type] ?? RefreshCw;
        const isLast = index === events.length - 1;
        const isResolved = event.type === "resolved";

        return (
          <li key={event.id} className="relative flex gap-4 pb-6 last:pb-0">
            {!isLast && <span aria-hidden="true" className="absolute left-4 top-9 -ml-px h-[calc(100%-2.25rem)] w-px bg-ink/10" />}

            <span
              className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full ring-1 ring-inset ${
                isResolved ? "bg-forest text-ivory ring-forest" : "bg-white text-forest ring-sage"
              }`}
            >
              <Icon aria-hidden="true" className="h-4 w-4" />
            </span>

            <div className="min-w-0 flex-1 pt-0.5">
              {onViewRequest && (
                <button
                  type="button"
                  onClick={() => onViewRequest(event.requestId)}
                  className="mb-0.5 max-w-full truncate text-xs font-medium tabular-nums text-forest hover:underline"
                >
                  {event.requestId} · {event.studentName}
                </button>
              )}

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                <p className="font-medium text-ink">{ACTION_TYPES[event.type]}</p>
                <time dateTime={event.timestamp} className="text-xs tabular-nums text-ink/60">
                  {formatDateTime(event.timestamp)}
                </time>
              </div>

              <EventDetail event={event} />

              <p className="mt-1 text-xs text-ink/60">
                {event.actorRole === "student" ? `Submitted by ${event.actor} (student)` : `By ${event.actor}`}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default ActivityTimeline;
