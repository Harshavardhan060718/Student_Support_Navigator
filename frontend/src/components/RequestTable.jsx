import { ArrowRight } from "lucide-react";
import { formatDate } from "../utils/format";
import { StatusBadge, UrgencyBadge } from "./StatusBadge";

function NewMarker({ request }) {
  if (request.acknowledged) return null;
  return (
    <span
      title="Not yet acknowledged"
      className="inline-block h-2 w-2 shrink-0 rounded-full bg-terracotta"
    >
      <span className="sr-only">Not yet acknowledged</span>
    </span>
  );
}

/**
 * Desktop: a table. Mobile: stacked cards.
 * Clicking anywhere on a row opens the request; the "View details" button
 * stays keyboard-focusable and its click bubbles up to the row handler.
 */
function RequestTable({ requests, onView }) {
  return (
    <>
      <div className="relative hidden overflow-x-auto md:block">
        <table className="w-full min-w-[56rem] text-left text-sm">
          <thead>
            <tr className="border-b border-ink/10 text-xs uppercase tracking-wider text-ink/60">
              <th scope="col" className="px-5 py-3 font-medium">Request</th>
              <th scope="col" className="px-3 py-3 font-medium">Student</th>
              <th scope="col" className="px-3 py-3 font-medium">Category</th>
              <th scope="col" className="px-3 py-3 font-medium">Urgency</th>
              <th scope="col" className="px-3 py-3 font-medium">Submitted</th>
              <th scope="col" className="px-3 py-3 font-medium">Status</th>
              <th scope="col" className="px-5 py-3 text-right font-medium">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {requests.map((request) => (
              <tr
                key={request.id}
                onClick={() => onView(request.id)}
                className="group cursor-pointer transition-colors hover:bg-ivory/70"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <NewMarker request={request} />
                    <span className="font-medium tabular-nums text-ink">{request.id}</span>
                  </div>
                </td>
                <td className="px-3 py-3.5">
                  <p className="font-medium text-ink">{request.studentName}</p>
                  <p className="text-xs text-ink/60">{request.studentId}</p>
                </td>
                <td className="px-3 py-3.5 text-ink/80">{request.category}</td>
                <td className="px-3 py-3.5">
                  <UrgencyBadge urgency={request.urgency} />
                </td>
                <td className="whitespace-nowrap px-3 py-3.5 tabular-nums text-ink/80">
                  {formatDate(request.submittedAt)}
                </td>
                <td className="px-3 py-3.5">
                  <StatusBadge status={request.status} />
                </td>
                <td className="px-5 py-3.5 text-right">
                  <button
                    type="button"
                    aria-label={`View details for ${request.id}, ${request.studentName}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:underline"
                  >
                    View details
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="divide-y divide-ink/10 md:hidden">
        {requests.map((request) => (
          <li key={request.id}>
            <button
              type="button"
              onClick={() => onView(request.id)}
              className="block w-full px-4 py-4 text-left hover:bg-ivory/70"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 font-medium tabular-nums">
                  <NewMarker request={request} />
                  {request.id}
                </span>
                <span className="text-xs tabular-nums text-ink/60">{formatDate(request.submittedAt)}</span>
              </div>
              <p className="mt-1.5 font-medium text-ink">{request.studentName}</p>
              <p className="text-sm text-ink/65">{request.category}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <UrgencyBadge urgency={request.urgency} />
                <StatusBadge status={request.status} />
              </div>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default RequestTable;
